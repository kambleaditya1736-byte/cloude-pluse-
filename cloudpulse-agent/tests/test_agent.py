from unittest.mock import patch

from fastapi.testclient import TestClient

import agent
from agent_api import app


client = TestClient(app)


def test_collect_host_has_real_metric_shape():
    payload = agent.collect_host()
    assert 0 <= payload['cpu_percent'] <= 100
    assert payload['memory_used_bytes'] >= 0
    assert payload['memory_total_bytes'] > 0
    assert 0 <= payload['memory_percent'] <= 100
    assert payload['disk_used_bytes'] >= 0
    assert payload['disk_total_bytes'] > 0
    assert 0 <= payload['disk_percent'] <= 100
    assert payload['network_bytes_sent'] >= 0
    assert payload['network_bytes_received'] >= 0
    assert payload['uptime_seconds'] >= 0
    assert payload['hostname']
    assert payload['os_info']


def test_docker_unavailable_returns_empty_list():
    with patch('docker.from_env', side_effect=RuntimeError('Docker unavailable')):
        assert agent.collect_containers() == []


def test_agent_health_endpoint():
    response = client.get('/health')
    assert response.status_code == 200
    assert response.json()['status'] == 'ok'


def test_agent_metrics_endpoint_returns_validated_payload():
    response = client.get('/metrics')
    assert response.status_code == 200
    data = response.json()
    assert data['host']['hostname']
    assert 0 <= data['host']['cpu_percent'] <= 100
    assert data['submission_id']
