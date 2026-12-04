from app.auth import hash_agent_token, verify_agent_token


def test_valid_token_matches_hash():
    token = 'cloudpulse-test-token'
    assert verify_agent_token(token, hash_agent_token(token))


def test_invalid_token_rejected():
    assert not verify_agent_token('wrong-token', hash_agent_token('right-token'))


def test_empty_token_rejected():
    assert not verify_agent_token('', hash_agent_token('right-token'))
