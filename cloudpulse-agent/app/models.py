from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class HostMetrics(BaseModel):
    cpu_percent: float = Field(ge=0, le=100)
    memory_used_bytes: int = Field(ge=0)
    memory_total_bytes: int = Field(gt=0)
    memory_percent: float = Field(ge=0, le=100)
    disk_used_bytes: int = Field(ge=0)
    disk_total_bytes: int = Field(gt=0)
    disk_percent: float = Field(ge=0, le=100)
    network_bytes_sent: int = Field(ge=0)
    network_bytes_received: int = Field(ge=0)
    uptime_seconds: float = Field(ge=0)
    hostname: str = Field(min_length=1, max_length=255)
    os_info: str = Field(max_length=1000)


class ContainerMetric(BaseModel):
    docker_id: str = Field(min_length=1, max_length=255)
    name: str = Field(min_length=1, max_length=255)
    image: str = Field(min_length=1, max_length=1000)
    status: str = Field(min_length=1, max_length=100)
    cpu_percent: Optional[float] = Field(default=None, ge=0, le=100)
    memory_bytes: Optional[int] = Field(default=None, ge=0)


class IngestionPayload(BaseModel):
    submission_id: str = Field(min_length=16, max_length=64)
    host: HostMetrics
    containers: list[ContainerMetric] = Field(default_factory=list, max_length=500)
    collected_at: datetime
