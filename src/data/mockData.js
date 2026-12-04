export const servers = [
  { id: 1, name: 'prod-api-01', ip: '10.42.0.12', region: 'US East', cpu: 72, memory: 68, status: 'Healthy', checked: 'Just now' },
  { id: 2, name: 'prod-db-primary', ip: '10.42.1.24', region: 'US East', cpu: 91, memory: 84, status: 'Critical', checked: '1 min ago' },
  { id: 3, name: 'staging-web-02', ip: '10.43.2.18', region: 'EU West', cpu: 54, memory: 61, status: 'Healthy', checked: '2 mins ago' },
  { id: 4, name: 'worker-eu-03', ip: '10.44.0.31', region: 'EU Central', cpu: 76, memory: 79, status: 'Warning', checked: '3 mins ago' },
  { id: 5, name: 'cache-redis-01', ip: '10.42.3.10', region: 'US West', cpu: 38, memory: 52, status: 'Healthy', checked: '4 mins ago' },
  { id: 6, name: 'prod-worker-05', ip: '10.42.4.44', region: 'US East', cpu: 88, memory: 93, status: 'Critical', checked: '5 mins ago' },
  { id: 7, name: 'monitor-agent-01', ip: '10.45.0.8', region: 'Asia Pacific', cpu: 29, memory: 41, status: 'Healthy', checked: '6 mins ago' }
];

export const alerts = [
  { id: 1, title: 'High memory utilization', server: 'prod-db-primary', severity: 'Critical', time: '2 min ago', status: 'Active' },
  { id: 2, title: 'CPU threshold exceeded', server: 'prod-worker-05', severity: 'Critical', time: '8 min ago', status: 'Active' },
  { id: 3, title: 'Disk usage approaching limit', server: 'worker-eu-03', severity: 'Warning', time: '14 min ago', status: 'Investigating' },
  { id: 4, title: 'Latency above baseline', server: 'staging-web-02', severity: 'Warning', time: '32 min ago', status: 'Resolved' },
  { id: 5, title: 'Certificate expires soon', server: 'prod-api-01', severity: 'Info', time: '1 hr ago', status: 'Acknowledged' }
];

export const activities = [
  { id: 1, title: 'Container restarted', detail: 'api-gateway-7bc9 was restarted', type: 'Container', time: '5 min ago' },
  { id: 2, title: 'Health check completed', detail: '24 servers checked successfully', type: 'Monitoring', time: '12 min ago' },
  { id: 3, title: 'Server added', detail: 'worker-ap-south-02 joined the fleet', type: 'Infrastructure', time: '28 min ago' },
  { id: 4, title: 'Alert acknowledged', detail: 'High memory utilization acknowledged by Alex', type: 'Alert', time: '42 min ago' },
  { id: 5, title: 'Deployment detected', detail: 'payments-v2.4 deployed to production', type: 'Deployment', time: '1 hr ago' }
];

export const containers = [
  { id: 1, name: 'api-gateway', image: 'cloudpulse/api:2.4.1', nodes: 6, cpu: 42, memory: '1.8 GB', status: 'Running' },
  { id: 2, name: 'payments-service', image: 'cloudpulse/payments:2.4.0', nodes: 4, cpu: 58, memory: '2.1 GB', status: 'Running' },
  { id: 3, name: 'postgres-primary', image: 'postgres:16', nodes: 1, cpu: 71, memory: '7.4 GB', status: 'Warning' },
  { id: 4, name: 'redis-cache', image: 'redis:7.2', nodes: 3, cpu: 24, memory: '3.2 GB', status: 'Running' },
  { id: 5, name: 'worker-jobs', image: 'cloudpulse/worker:1.9.3', nodes: 8, cpu: 86, memory: '4.8 GB', status: 'Critical' },
  { id: 6, name: 'metrics-agent', image: 'prometheus/node-exporter', nodes: 24, cpu: 8, memory: '128 MB', status: 'Running' }
];

export const cpuData = [
  { time: '00:00', value: 38 }, { time: '04:00', value: 42 }, { time: '08:00', value: 48 },
  { time: '12:00', value: 62 }, { time: '16:00', value: 55 }, { time: '20:00', value: 45 }, { time: '23:59', value: 45 }
];
export const memoryData = [
  { time: '00:00', value: 58 }, { time: '04:00', value: 62 }, { time: '08:00', value: 64 },
  { time: '12:00', value: 71 }, { time: '16:00', value: 75 }, { time: '20:00', value: 69 }, { time: '23:59', value: 68 }
];
export const networkData = [
  { time: '00:00', inbound: 1.1, outbound: .7 }, { time: '04:00', inbound: 1.4, outbound: .8 },
  { time: '08:00', inbound: 2.1, outbound: 1.2 }, { time: '12:00', inbound: 2.8, outbound: 1.6 },
  { time: '16:00', inbound: 2.3, outbound: 1.4 }, { time: '20:00', inbound: 1.8, outbound: 1.1 }
];