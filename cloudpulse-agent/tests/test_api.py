from unittest.mock import MagicMock, patch

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

VALID_PAYLOAD = {
    'submission_id': '1234567890123456',
    'host': {
        'cpu_percent': 12.5,
        'memory_used_bytes': 4000000000,
        'memory_total_bytes': 8000000000,
        'memory_percent': 50.0,
        'disk_used_bytes': 55000000000,
        'disk_total_bytes': 100000000000,
        'disk_percent': 55.0,
        'network_bytes_sent': 100,
        'network_bytes_received': 200,
        'uptime_seconds': 3600,
        'hostname': 'ubuntu-server',
        'os_info': 'Linux 6.8',
    },
    'containers': [],
    'collected_at': '2026-12-04T12:00:00Z',
}

AUTH_HEADERS = {'Authorization': 'Bearer valid'}
AGENT = {'id': 'a', 'server_id': 'b', 'user_id': 'c'}


def test_missing_token_rejected():
    with patch('app.main.get_store') as get_store:
        response = client.post('/v1/ingest', json=VALID_PAYLOAD)

    assert response.status_code == 401
    assert response.json()['detail'] == 'Missing agent token'
    get_store.assert_not_called()


def test_invalid_token_rejected():
    store = MagicMock()
    store.resolve_agent.side_effect = PermissionError

    with patch('app.main.get_store', return_value=store):
        response = client.post('/v1/ingest', json=VALID_PAYLOAD,
                               headers={'Authorization': 'Bearer invalid'})

    assert response.status_code == 401
    assert response.json()['detail'] == 'Invalid or revoked agent token'


def test_malformed_payload_rejected():
    with patch('app.main.get_store') as get_store:
        response = client.post('/v1/ingest', json={'host': {}},
                               headers=AUTH_HEADERS)

    assert response.status_code == 422
    get_store.assert_not_called()


def test_duplicate_submission_is_accepted_without_reinsert():
    store = MagicMock()
    store.resolve_agent.return_value = AGENT
    store.metric_already_received.return_value = True

    with patch('app.main.get_store', return_value=store):
        response = client.post('/v1/ingest', json=VALID_PAYLOAD,
                               headers=AUTH_HEADERS)

    assert response.status_code == 200
    assert response.json() == {
        'status': 'duplicate',
        'submission_id': '1234567890123456',
    }
    store.record_submission.assert_not_called()


def test_successful_ingestion_is_accepted():
    store = MagicMock()
    store.resolve_agent.return_value = AGENT
    store.metric_already_received.return_value = False

    with patch('app.main.get_store', return_value=store):
        response = client.post('/v1/ingest', json=VALID_PAYLOAD,
                               headers=AUTH_HEADERS)

    assert response.status_code == 200
    assert response.json() == {
        'status': 'accepted',
        'submission_id': '1234567890123456',
    }
    store.record_submission.assert_called_once()


def test_database_ingestion_failure_returns_502():
    store = MagicMock()
    store.resolve_agent.return_value = AGENT
    store.metric_already_received.return_value = False
    store.record_submission.side_effect = RuntimeError('database unavailable')

    with patch('app.main.get_store', return_value=store):
        response = client.post('/v1/ingest', json=VALID_PAYLOAD,
                               headers=AUTH_HEADERS)

    assert response.status_code == 502
    assert response.json()['detail'] == 'Metric ingestion failed'


def test_metric_ingestion_uses_recorded_at():
    from app.supabase_store import SupabaseStore

    store = SupabaseStore.__new__(SupabaseStore)
    store.client = MagicMock()

    submission_table = MagicMock()
    submission_table.insert.return_value.execute.return_value = MagicMock(data=[{'submission_id': '123'}])
    metrics_table = MagicMock()
    metrics_table.insert.return_value.execute.return_value = MagicMock(data=[{'id': 'metric'}])

    def table(name):
        if name == 'metric_submissions':
            return submission_table
        if name == 'metrics':
            return metrics_table
        mock_table = MagicMock()
        mock_table.update.return_value.eq.return_value.eq.return_value.execute.return_value = MagicMock(data=[])
        mock_table.update.return_value.eq.return_value.execute.return_value = MagicMock(data=[])
        return mock_table

    store.client.table.side_effect = table
    store.record_submission(AGENT, VALID_PAYLOAD)

    inserted = metrics_table.insert.call_args.args[0]
    assert inserted['recorded_at'] == VALID_PAYLOAD['collected_at']
    assert 'created_at' not in inserted
