import hashlib
import hmac


def hash_agent_token(token: str) -> str:
    return hashlib.sha256(token.encode('utf-8')).hexdigest()


def verify_agent_token(provided_token: str, stored_hash: str) -> bool:
    if not provided_token or not stored_hash:
        return False
    return hmac.compare_digest(hash_agent_token(provided_token), stored_hash)
