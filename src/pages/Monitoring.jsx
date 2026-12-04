import { useEffect, useMemo, useState } from 'react';
import { Cpu, MemoryStick, Network, HardDrive, Clock3 } from 'lucide-react';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ChartCard from '../components/ChartCard';
import MetricCard from '../components/MetricCard';
import { useAuth } from '../context/AuthContext';
import { useCloudPulse } from '../context/CloudPulseContext';
import { fetchMetrics } from '../services/metricsService';

const tooltip={background:'var(--panel)',border:'1px solid var(--border)',borderRadius:8,color:'var(--text)'};

function formatUptime(seconds){
  if (!Number.isFinite(seconds)) return '—';
  const days=Math.floor(seconds/86400);
  const hours=Math.floor((seconds%86400)/3600);
  const mins=Math.floor((seconds%3600)/60);
  return days ? `${days}d ${hours}h` : hours ? `${hours}h ${mins}m` : `${mins}m`;
}

function formatTime(value){
  if (!value) return 'No metrics received';
  return new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'medium'}).format(new Date(value));
}

export default function Monitoring(){
  const {user}=useAuth();
  const {servers,containers}=useCloudPulse();
  const [range,setRange]=useState('Last 24 hours');
  const [serverId,setServerId]=useState('all');
  const [metrics,setMetrics]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');

  useEffect(()=>{
    if(!user){setMetrics([]);setLoading(false);return;}
    let active=true;
    const hours=range==='Last 24 hours'?24:range==='Last 7 days'?168:720;
    setLoading(true);setError('');
    fetchMetrics(user.id,new Date(Date.now()-hours*60*60*1000),serverId==='all'?undefined:serverId)
      .then(rows=>{if(active)setMetrics(rows);})
      .catch(loadError=>{if(active)setError(loadError?.message||'Unable to load metrics.');})
      .finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false};
  },[user,range,serverId]);

  const chartData=useMemo(()=>metrics.map(row=>({
    time:new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(row.recorded_at)),
    cpu:Number(row.cpu_percent||0),memory:Number(row.memory_percent||0),disk:Number(row.disk_percent||0),
    sent:Number(row.network_bytes_sent||0),received:Number(row.network_bytes_received||0),
  })),[metrics]);

  const latest=metrics.at(-1);
  const selectedServer=serverId==='all'?null:servers.find(server=>server.id===serverId);
  const lastSeen=latest?.recorded_at || selectedServer?.last_seen_at;
  const stale=lastSeen ? Date.now()-new Date(lastSeen).getTime()>5*60*1000 : true;
  const agentInstalled=selectedServer?.agent_installed ?? false;
  const statusLabel=serverId==='all'
    ? (!latest?'No metrics received':stale?'Offline':'Online')
    : (!selectedServer?'No server selected':!agentInstalled?'Agent not installed':!latest?'No metrics received':stale?'Offline':'Online');
  const serverContainers=serverId==='all'?containers:containers.filter(container=>container.server_id===serverId);

  return <>
    <div className="page-header"><div><h1>Monitoring</h1><p>Real resource and network telemetry.</p></div><div className="header-actions"><select className="chart-filter" value={serverId} onChange={e=>setServerId(e.target.value)} aria-label="Select server"><option value="all">All servers</option>{servers.map(server=><option key={server.id} value={server.id}>{server.name}</option>)}</select><select className="chart-filter" value={range} onChange={e=>setRange(e.target.value)} aria-label="Monitoring time range"><option>Last 24 hours</option><option>Last 7 days</option><option>Last 30 days</option></select></div></div>
    {error&&<div className="auth-message error server-state" role="alert">{error}</div>}
    {loading?<div className="loading-state" role="status">Loading real metrics…</div>:<>
      <div className="auth-message success server-state" role="status">Status: {statusLabel}</div>
      <div className="metrics-grid primary-metrics">
        <MetricCard title="CPU usage" value={latest?`${Number(latest.cpu_percent||0).toFixed(1)}%`:'—'} change={lastSeen?'Latest sample':'Waiting for agent'} icon={Cpu} tone="purple" status={statusLabel}/>
        <MetricCard title="RAM usage" value={latest?`${Number(latest.memory_percent||0).toFixed(1)}%`:'—'} change={lastSeen?'Latest sample':'Waiting for agent'} icon={MemoryStick} tone="cyan" status={statusLabel}/>
        <MetricCard title="Disk usage" value={latest?`${Number(latest.disk_percent||0).toFixed(1)}%`:'—'} change={lastSeen?'Latest sample':'Waiting for agent'} icon={HardDrive} tone="orange" status={statusLabel}/>
        <MetricCard title="System uptime" value={latest?formatUptime(Number(latest.uptime_seconds||0)):'—'} change={formatTime(lastSeen)} icon={Clock3} tone="green" status={statusLabel}/>
      </div>
      <div className="large-charts">
        <ChartCard title="CPU utilization" subtitle="Actual host CPU percentage"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartData}><CartesianGrid stroke="var(--border)"/><XAxis dataKey="time" stroke="var(--muted)"/><YAxis stroke="var(--muted)" unit="%"/><Tooltip contentStyle={tooltip}/><Line dataKey="cpu" stroke="#727ff0" strokeWidth={3}/></LineChart></ResponsiveContainer></ChartCard>
        <ChartCard title="Memory utilization" subtitle="Actual host RAM percentage"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="m-real"><stop offset="5%" stopColor="#22c7d6" stopOpacity={0.4}/><stop offset="95%" stopColor="#22c7d6" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="var(--border)"/><XAxis dataKey="time" stroke="var(--muted)"/><YAxis stroke="var(--muted)" unit="%"/><Tooltip contentStyle={tooltip}/><Area dataKey="memory" stroke="#22c7d6" fill="url(#m-real)"/></AreaChart></ResponsiveContainer></ChartCard>
        <ChartCard title="Disk utilization" subtitle="Actual root filesystem usage"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><CartesianGrid stroke="var(--border)"/><XAxis dataKey="time" stroke="var(--muted)"/><YAxis stroke="var(--muted)" unit="%"/><Tooltip contentStyle={tooltip}/><Area dataKey="disk" stroke="#f5ad48" fill="#f5ad48" fillOpacity={.16}/></AreaChart></ResponsiveContainer></ChartCard>
        <ChartCard title="Network counters" subtitle="Actual cumulative bytes sent and received"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid stroke="var(--border)"/><XAxis dataKey="time" stroke="var(--muted)"/><YAxis stroke="var(--muted)"/><Tooltip contentStyle={tooltip}/><Bar dataKey="sent" fill="#6574f7"/><Bar dataKey="received" fill="#22b6c9"/></BarChart></ResponsiveContainer></ChartCard>
      </div>
      <section className="table-card"><header className="table-toolbar"><div><h3>Docker containers</h3><p>{serverContainers.length} discovered containers</p></div></header><div className="container-grid">{serverContainers.map(container=><article className="container-card" key={container.id||container.docker_id}><div className="container-card-head"><div className="container-icon"><Network size={18}/></div><span className="badge"><i/>{container.status||'Unknown'}</span></div><h3>{container.name}</h3><code>{container.image}</code><div className="container-stats"><div><small>CPU</small><strong>{container.cpu_percent!=null?`${Number(container.cpu_percent).toFixed(1)}%`:'—'}</strong></div><div><small>Memory</small><strong>{container.memory_bytes!=null?`${Math.round(container.memory_bytes/1048576)} MB`:'—'}</strong></div><div><small>Updated</small><strong>{container.updated_at?new Date(container.updated_at).toLocaleTimeString(): '—'}</strong></div></div></article>)}</div>{serverContainers.length===0&&<div className="empty-state">No Docker containers discovered or Docker is unavailable.</div>}</section>
    </>}
  </>;
}