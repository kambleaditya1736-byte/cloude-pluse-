import json
import logging
import os
import platform
import signal
import sys
import threading
import time
import uuid

import httpx
import psutil
import uvicorn

logging.basicConfig(
    level=os.getenv('LOG_LEVEL', 'INFO').upper(),
    format='%(asctime)s %(levelname)s %(name)s %(message)s',
)
logger = logging.getLogger('cloudpulse.agent')

running = True


def stop(*_args):
    global running
    running = False
    logger.info('CloudPulse monitoring agent received shutdown signal')


signal.signal(signal.SIGTERM, stop)
signal.signal(signal.SIGINT, stop)


def collect_host():
    memory = psutil.virtual_memory()
    disk = psutil.disk_usage('/')
    net = psutil.net_io_counters()
    uptime = max(0.0, time.time() - psutil.boot_time())

    return {
        'cpu_percent': round(psutil.cpu_percent(interval=0.1), 2),
        'memory_used_bytes': int(memory.used),
        'memory_total_bytes': int(memory.total),
        'memory_percent': round(memory.percent, 2),
        'disk_used_bytes': int(disk.used),
        'disk_total_bytes': int(disk.total),
        'disk_percent': round(disk.percent, 2),
        'network_bytes_sent': int(net.bytes_sent),
        'network_bytes_received': int(net.bytes_recv),
        'uptime_seconds': round(uptime, 2),
        'hostname': platform.node() or 'unknown-host',
        'os_info': platform.platform(),
    }


def collect_containers():
    try:
        import docker
        client = docker.from_env(timeout=2)
        client.ping()
    except Exception as exc:
        logger.info('Docker unavailable; continuing without container metrics: %s', exc)
        return []

    containers = []
    try:
        container_list = client.containers.list(all=True)
    except Exception as exc:
        logger.warning('Unable to list Docker containers: %s', exc)
        return []

    for container in container_list:
        cpu_percent = None
        memory_bytes = None
        try:
            stats = container.stats(stream=False)
            cpu = stats.get('cpu_stats', {})
            precpu = stats.get('precpu_stats', {})
            cpu_delta = cpu.get('cpu_usage', {}).get('total_usage', 0) - precpu.get('cpu_usage', {}).get('total_usage', 0)
            system_delta = cpu.get('system_cpu_usage', 0) - precpu.get('system_cpu_usage', 0)
            online_cpus = cpu.get('online_cpus') or len(cpu.get('cpu_usage', {}).get('percpu_usage', []) or [1])
            if system_delta > 0 and cpu_delta > 0:
                cpu_percent = round((cpu_delta / system_delta) * online_cpus * 100, 2)
            memory_bytes = stats.get('memory_stats', {}).get('usage')
        except Exception:
            logger.debug('Container stats unavailable for %s', container.id, exc_info=True)

        try:
            image = container.image.tags[0] if container.image.tags else container.image.short_id
        except Exception:
            image = 'unknown'

        containers.append({
            'docker_id': container.id,
            'name': container.name,
            'image': image,
            'status': container.status,
            'cpu_percent': cpu_percent,
            'memory_bytes': int(memory_bytes) if memory_bytes is not None else None,
        })
    return containers


def build_payload():
    return {
        'submission_id': uuid.uuid4().hex,
        'host': collect_host(),
        'containers': collect_containers(),
        'collected_at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
    }


def submit_once(base_url: str, token: str, timeout: float):
    payload = build_payload()
    response = httpx.post(
        f'{base_url.rstrip("/")}/v1/ingest',
        headers={'Authorization': f'Bearer {token}'},
        json=payload,
        timeout=timeout,
    )
    response.raise_for_status()
    return response.json()


def run_submission_loop(base_url: str, token: str, interval: int, timeout: float):
    logger.info('Metric collection started; interval=%s seconds', interval)
    while running:
        try:
            result = submit_once(base_url, token, timeout)
            logger.info('Metrics submitted: %s', result.get('status'))
        except httpx.TimeoutException:
            logger.warning('Metric submission timed out; retrying')
        except httpx.HTTPStatusError as exc:
            logger.warning('Metric submission rejected with HTTP %s', exc.response.status_code)
        except Exception:
            logger.exception('Metric submission failed; retrying')

        deadline = time.monotonic() + interval
        while running and time.monotonic() < deadline:
            time.sleep(min(1.0, deadline - time.monotonic()))


def main():
    base_url = os.getenv('CLOUDPULSE_INGEST_URL')
    token = os.getenv('CLOUDPULSE_AGENT_TOKEN')
    interval = int(os.getenv('CLOUDPULSE_INTERVAL_SECONDS', '15'))
    timeout = float(os.getenv('CLOUDPULSE_REQUEST_TIMEOUT_SECONDS', '10'))

    if interval < 1:
        logger.error('CLOUDPULSE_INTERVAL_SECONDS must be at least 1')
        sys.exit(2)
    if not base_url or not token:
        logger.error('CLOUDPULSE_INGEST_URL and CLOUDPULSE_AGENT_TOKEN are required')
        sys.exit(2)

    api_host = os.getenv('CLOUDPULSE_API_HOST', '127.0.0.1')
    api_port = int(os.getenv('CLOUDPULSE_API_PORT', '8001'))

    worker = threading.Thread(
        target=run_submission_loop,
        args=(base_url, token, interval, timeout),
        name='cloudpulse-submission-loop',
        daemon=True,
    )
    worker.start()

    try:
        from agent_api import app
        uvicorn.run(app, host=api_host, port=api_port, log_config=None)
    finally:
        stop()
        logger.info('CloudPulse monitoring agent stopped gracefully')


if __name__ == '__main__':
    main()
