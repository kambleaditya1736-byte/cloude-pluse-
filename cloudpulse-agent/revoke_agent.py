import argparse
from datetime import datetime, timezone

from app.config import settings
from supabase import create_client


def main():
    parser = argparse.ArgumentParser(description='Revoke a CloudPulse monitoring agent')
    parser.add_argument('--user-id', required=True)
    parser.add_argument('--server-id', required=True)
    args = parser.parse_args()

    client = create_client(settings.supabase_url, settings.supabase_service_role_key)
    revoked_at = datetime.now(timezone.utc).isoformat()
    result = (client.table('monitoring_agents').update({'revoked_at': revoked_at})
              .eq('server_id', args.server_id).eq('user_id', args.user_id).execute())
    if not result.data:
        raise SystemExit('No monitoring agent found for that server')

    (client.table('servers').update({'agent_installed': False})
     .eq('id', args.server_id).eq('user_id', args.user_id).execute())
    print('Agent revoked')


if __name__ == '__main__':
    main()
