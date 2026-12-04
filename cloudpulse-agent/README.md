# CloudPulse Linux Monitoring Agent

This directory contains:

- FastAPI ingestion backend
- Linux host and Docker metrics agent
- Agent registration and revocation commands
- Supabase migration and tests

## Security model

- The agent token is a secret shown once during registration.
- Supabase stores only `SHA-256(token)`, never the token.
- The backend uses the Supabase **service-role key** only on the trusted backend.
- Never put the service-role key or agent token in React/Vite or `.env.local`.
- Every ingestion request is matched to one server and user through `monitoring_agents`.

## Prerequisites

Ubuntu 24.04 server, Docker optional, Python 3.12+, network access to the ingestion API, and a public HTTPS URL for production.

## 1. Supabase migration

Apply `../supabase/migrations/202612040001_cloudpulse_monitoring.sql` in the Supabase SQL editor before registering an agent.

## 2. Run the trusted backend

On a trusted Ubuntu host:

```bash
cd /path/to/oe-project/cloudpulse-agent
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
chmod 600 .env
```

Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env`, then start:

```bash
uvicorn app.main:app --host 127.0.0.1 --port 8000
curl http://127.0.0.1:8000/health
```

Put the API behind Nginx/Caddy or another TLS reverse proxy in production.

## 3. Register an agent

Create a server in CloudPulse first and copy its UUID and your authenticated user UUID. Run on the trusted backend:

```bash
python3 register_agent.py --user-id USER_UUID --server-id SERVER_UUID
```

Save the printed token in the protected Linux agent environment file. The token is not recoverable after it leaves the terminal.

Rotate/re-register with the same command:

```bash
python3 register_agent.py --user-id USER_UUID --server-id SERVER_UUID --rotate
```

Revoke:

```bash
python3 revoke_agent.py --user-id USER_UUID --server-id SERVER_UUID
```

## 4. Run the standalone Linux metrics agent

From Ubuntu WSL or an Ubuntu server:

```bash
cd /path/to/oe-project/cloudpulse-agent
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade pip
python3 -m pip install -r requirements.txt
cp .env.example .env
chmod 600 .env
```

Set `CLOUDPULSE_INGEST_URL` and `CLOUDPULSE_AGENT_TOKEN` in `.env` for future ingestion. To run the local metrics API without ingestion credentials, start:

```bash
uvicorn agent_api:app --host 127.0.0.1 --port 8001
```

Endpoints:

- `GET http://127.0.0.1:8001/health`
- `GET http://127.0.0.1:8001/metrics`

The `/metrics` response is Pydantic-validated and generated entirely from the host at request time. Docker is optional; if its socket or SDK is unavailable, container metrics are an empty list and host collection continues.

## 5. Install as a systemd service

Copy this project or at least `agent.py`, `agent_api.py`, `app/models.py`, and `requirements.txt` to the monitored server:

```bash
sudo apt update
sudo apt install -y python3 python3-venv python3-pip
sudo mkdir -p /opt/cloudpulse-agent
sudo cp -r agent.py agent_api.py app requirements.txt /opt/cloudpulse-agent/
sudo python3 -m venv /opt/cloudpulse-agent/.venv
sudo /opt/cloudpulse-agent/.venv/bin/pip install -r /opt/cloudpulse-agent/requirements.txt
sudo install -d -m 750 /etc/cloudpulse
sudo tee /etc/cloudpulse/agent.env >/dev/null <<'EOF'
CLOUDPULSE_INGEST_URL=https://monitoring.example.com
CLOUDPULSE_AGENT_TOKEN=replace-with-registration-token
CLOUDPULSE_INTERVAL_SECONDS=15
CLOUDPULSE_REQUEST_TIMEOUT_SECONDS=10
CLOUDPULSE_API_HOST=127.0.0.1
CLOUDPULSE_API_PORT=8001
LOG_LEVEL=INFO
EOF
sudo chmod 600 /etc/cloudpulse/agent.env
```

Create and enable systemd:

```bash
sudo tee /etc/systemd/system/cloudpulse-agent.service >/dev/null <<'EOF'
[Unit]
Description=CloudPulse infrastructure monitoring agent
After=network-online.target docker.service
Wants=network-online.target

[Service]
Type=simple
EnvironmentFile=/etc/cloudpulse/agent.env
WorkingDirectory=/opt/cloudpulse-agent
ExecStart=/opt/cloudpulse-agent/.venv/bin/python /opt/cloudpulse-agent/agent.py
Restart=always
RestartSec=10
User=nobody
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable --now cloudpulse-agent
sudo systemctl status cloudpulse-agent --no-pager
sudo journalctl -u cloudpulse-agent -f
```

Docker discovery requires access to `/var/run/docker.sock`; do not grant it unless Docker container metrics are required.

## 6. Manual checks

```bash
curl -fsS http://127.0.0.1:8001/health
curl -fsS http://127.0.0.1:8001/metrics
sudo systemctl stop cloudpulse-agent
sudo systemctl start cloudpulse-agent
```

## Tests

```bash
cd /path/to/oe-project/cloudpulse-agent
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
SUPABASE_URL=https://example.supabase.co SUPABASE_SERVICE_ROLE_KEY=test-only pytest -q
```

Never use a real service-role key in test commands or checked-in files.

## Offline behavior

Network failures are logged and retried every 15 seconds by default. Docker unavailability is logged and is not fatal. No monitoring value is fabricated; unavailable container details may remain `null`, while host metrics come from `psutil` and platform APIs.

## Container operations

The agent discovers containers and reports state/resource usage only. It does not restart, stop, or remove containers.
