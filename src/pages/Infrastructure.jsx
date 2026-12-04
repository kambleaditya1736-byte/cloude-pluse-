import { Cloud, Database, Network, ShieldCheck } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import ServerTable from '../components/ServerTable';
import { useCloudPulse } from '../context/CloudPulseContext';

export default function Infrastructure(){
  const {servers}=useCloudPulse();
  const regions=new Set(servers.map(server=>server.region)).size;
  return <>
    <div className="page-header"><div><h1>Infrastructure</h1><p>Resource topology and environment health.</p></div></div>
    <div className="metrics-grid primary-metrics"><MetricCard title="Cloud Providers" value="3" change="Demo catalog" icon={Cloud} status="Connected"/><MetricCard title="Network Regions" value={regions} change={`${servers.length} servers`} icon={Network} tone="cyan" status="Healthy"/><MetricCard title="Databases" value="12" change="Demo data" icon={Database} tone="purple" status="Healthy"/><MetricCard title="Security Policies" value="46" change="No drift" icon={ShieldCheck} tone="green" status="Compliant"/></div>
    <div className="topology-card"><h3>Production topology <span className="demo-label">Demo</span></h3><div className="topology"><div><b>Load Balancer</b><small>lb-prod-01</small></div><span/><div><b>API Cluster</b><small>6 pods active</small></div><span/><div><b>Database Cluster</b><small>Primary + 2 replicas</small></div></div></div>
    <ServerTable servers={servers}/>
  </>;
}