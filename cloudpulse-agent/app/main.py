import logging
from functools import lru_cache

from fastapi import FastAPI, Header, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .models import IngestionPayload
from .supabase_store import SupabaseStore

logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
logger = logging.getLogger('cloudpulse.ingestion')

app = FastAPI(title='CloudPulse Monitoring Ingestion', version='1.0.0')
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(',')],
    allow_methods=['GET', 'POST'],
    allow_headers=['Authorization', 'Content-Type'],
)


@lru_cache(maxsize=1)
def get_store() -> SupabaseStore:
    return SupabaseStore(settings.supabase_url, settings.supabase_service_role_key)


@app.get('/health')
def health():
    return {'status': 'ok'}


@app.post('/v1/ingest')
def ingest(payload: IngestionPayload, authorization: str = Header(default='')):
    scheme, _, token = authorization.partition(' ')
    if scheme.lower() != 'bearer' or not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Missing agent token')

    store = get_store()

    try:
        agent = store.resolve_agent(token)
    except PermissionError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid or revoked agent token')

    if store.metric_already_received(payload.submission_id):
        return {'status': 'duplicate', 'submission_id': payload.submission_id}

    try:
        store.record_submission(agent, payload.model_dump(mode='json'))
    except Exception:
        logger.exception('Failed to ingest metrics for agent %s', agent['id'])
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail='Metric ingestion failed')

    return {'status': 'accepted', 'submission_id': payload.submission_id}
