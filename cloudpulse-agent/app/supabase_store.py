import logging
from datetime import datetime, timezone
from typing import Any

from supabase import create_client

from .auth import verify_agent_token

logger = logging.getLogger('cloudpulse.ingestion')


class SupabaseStore:
    def __init__(self, url: str, service_role_key: str):
        self.client = create_client(url, service_role_key)

    def resolve_agent(self, token: str) -> dict[str, Any]:
        if not token:
            raise PermissionError('Missing agent token')

        result = self.client.table('monitoring_agents').select(
            'id,user_id,server_id,token_hash,revoked_at,last_seen_at'
        ).execute()

        for agent in result.data or []:
            if agent.get('revoked_at') is None and verify_agent_token(token, agent.get('token_hash')):
                return agent

        raise PermissionError('Invalid or revoked agent token')

    def metric_already_received(self, submission_id: str) -> bool:
        result = (self.client.table('metric_submissions')
                  .select('submission_id')
                  .eq('submission_id', submission_id)
                  .limit(1)
                  .execute())
        return bool(result.data)

    def record_submission(self, agent: dict[str, Any], payload: dict[str, Any]) -> None:
        submission_id = payload['submission_id']
        host = payload['host']
        now = datetime.now(timezone.utc).isoformat()

        result = (self.client.table('metric_submissions')
                  .insert({'submission_id': submission_id, 'agent_id': agent['id'],
                           'server_id': agent['server_id'], 'received_at': now})
                  .execute())
        if not result.data:
            raise RuntimeError('Could not record metric submission')

        metrics_row = {
            'user_id': agent['user_id'],
            'server_id': agent['server_id'],
            'submission_id': submission_id,
            'cpu_percent': host['cpu_percent'],
            'memory_percent': host['memory_percent'],
            'disk_percent': host['disk_percent'],
            'network_bytes_sent': host['network_bytes_sent'],
            'network_bytes_received': host['network_bytes_received'],
            'uptime_seconds': host['uptime_seconds'],
            'hostname': host['hostname'],
            'os_info': host['os_info'],
            'recorded_at': payload['collected_at'],
        }
        self.client.table('metrics').insert(metrics_row).execute()

        container_rows = []
        for container in payload.get('containers', []):
            container_rows.append({
                'user_id': agent['user_id'],
                'server_id': agent['server_id'],
                'docker_id': container['docker_id'],
                'name': container['name'],
                'image': container['image'],
                'status': container['status'],
                'cpu_percent': container.get('cpu_percent'),
                'memory_bytes': container.get('memory_bytes'),
                'updated_at': now,
            })

        if container_rows:
            self.client.table('containers').upsert(
                container_rows,
                on_conflict='user_id,docker_id',
            ).execute()

        server_update = {'status': 'Healthy', 'updated_at': now, 'last_seen_at': now}
        if 'cpu_percent' in host:
            server_update['cpu_percent'] = host['cpu_percent']
        if 'memory_percent' in host:
            server_update['memory_percent'] = host['memory_percent']
        (self.client.table('servers')
         .update(server_update)
         .eq('id', agent['server_id'])
         .eq('user_id', agent['user_id'])
         .execute())

        (self.client.table('monitoring_agents')
         .update({'last_seen_at': now})
         .eq('id', agent['id'])
         .execute())
