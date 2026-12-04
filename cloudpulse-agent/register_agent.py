import argparse
import secrets

from app.auth import hash_agent_token
from app.config import settings
from supabase import create_client


def main():
    parser = argparse.ArgumentParser(description='Register a CloudPulse monitoring agent')
    parser.add_argument('--user-id', required=True)
    parser.add_argument('--server-id', required=True)
    parser.add_argument('--rotate', action='store_true')
    args = parser.parse_args()

    client = create_client(settings.supabase_url, settings.supabase_service_role_key)
    server = (client.table('servers').select('id,user_id')
              .eq('id', args.server_id).eq('user_id', args.user_id).limit(1).execute())
    if not server.data:
        raise SystemExit('Server does not exist or is not owned by this user')

    token = secrets.token_urlsafe(48)
    existing = (client.table('monitoring_agents').select('id')
                .eq('server_id', args.server_id).limit(1).execute())

    if existing.data:
        (client.table('monitoring_agents').update({
            'token_hash': hash_agent_token(token),
            'revoked_at': None,
            'last_seen_at': None,
        }).eq('id', existing.data[0]['id']).execute())
    else:
        (client.table('monitoring_agents').insert({
            'user_id': args.user_id,
            'server_id': args.server_id,
            'token_hash': hash_agent_token(token),
        }).execute())

    (client.table('servers').update({'agent_installed': True})
     .eq('id', args.server_id).eq('user_id', args.user_id).execute())

    print(token)


if __name__ == '__main__':
    main()
