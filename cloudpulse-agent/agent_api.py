import logging

from fastapi import FastAPI

from app.models import HostMetrics, IngestionPayload
import agent

logger = logging.getLogger("cloudpulse.agent.api")
app = FastAPI(title="CloudPulse Linux Monitoring Agent", version="1.0.0")


@app.get("/health")
def health():
    return {"status": "ok", "service": "cloudpulse-agent"}


@app.get("/metrics", response_model=IngestionPayload)
def metrics():
    payload = agent.build_payload()
    validated = IngestionPayload.model_validate(payload)
    logger.info("Metrics collected and validated")
    return validated
