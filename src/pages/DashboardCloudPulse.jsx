import { useState } from 'react';
import { Server, HeartPulse, TriangleAlert, ShieldCheck, Cpu, MemoryStick, Network, Clock3 } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import MetricCard from '../components/MetricCard';
import ChartCard from '../components/ChartCard';
import ServerTable from '../components/ServerTable';
import AlertList from '../components/AlertList';
import AddServerModal from '../components/AddServerModal';
import { useCloudPulse } from '../context/CloudPulseContext';
import { cpuData, memoryData, networkData } from '../data/mockData';

const tooltip={background:'var(--panel)',border:'1px solid var(--border)',borderRadius:8,color:'var(--text)'};

export default function DashboardCloudPulse(){
  const {servers,alerts,activities,addServer,updateServer,deleteServer}=useCloudPulse();
  const [range,setRange]=useState('Last 24 hours');
  const [modal,setModal]=useState(false);
  const [editing,setEditing]=useState(null);
  const healthy=servers.filter(s=>s.status==='Healthy').length;
  const warning=servers.filter(s=>s.status==='Warning').length;
  const critical=servers.filter(s=>s.status==='Critical').length;
  const avgCpu=servers.length ? Math.round(servers.reduce((sum,s)=>sum+s.cpu,0)/servers.length) : 0;
  const avgMemory=servers.length ? Math.round(servers.reduce((sum,s)=>sum+s.memory,0)/servers.length) : 0;
  const health=[{name:'Healthy',value:healthy,color:'#36d399'},{name:'Warning',value:warning,color:'#f5ad48'},{name:'Critical',value:critical,color:'#f46f7a'}];
  const rangeFactor=range==='Last 24 hours'?1:range==='Last 7 days'?1.06:1.12;

  return <>
    <div className="page-header"><div><h1>Infrastructure Overview</h1><p>Monitor infrastructure health and performance across all environments.</p></div><button className="primary-button" onClick={()=>{setEditing(null);setModal(true)}}>+ Add Server</button></div>
    <div className="metrics-grid primary-metrics"><MetricCard title="Total Servers" value={servers.length} change={`${servers.length ? '+2' : '0'}`} icon={Server} status="Demo inventory"/><MetricCard title="Healthy Servers" value={healthy} change={`${healthy} total`} icon={HeartPulse} tone="green" status="Optimal"/><MetricCard title="Critical Servers" value={critical} change={critical?'Needs attention':'Clear'} icon={TriangleAlert} tone="red" status="Attention"/><MetricCard title="Warning Servers" value={warning} change={warning?'Monitor':'Clear'} icon={ShieldCheck} tone="orange" status="Monitor"/></div>
    <div className="metrics-grid secondary-metrics"><MetricCard title="Average CPU Usage" value={`${avgCpu}%`} change="Demo metric" icon={Cpu} tone="purple" status="Normal"/><MetricCard title="Average Memory Usage" value={`${avgMemory}%`} change="Demo metric" icon={MemoryStick} tone="cyan" status="Normal"/><MetricCard title="Network Traffic" value={`${(1.8*rangeFactor).toFixed(1)} GB/s`} change="Demo metric" icon={Network} tone="blue" status="Demo"/><MetricCard title="System Uptime" value="99.95%" change="Demo metric" icon={Clock3} tone="green" status="Stable"/></div>
    <div className="charts-grid">
      <ChartCard title="CPU Usage" subtitle="Demo average across all servers" action={<select className="chart-filter" value={range} onChange={e=>setRange(e.target.value)}><option>Last 24 hours</option><option>Last 7 days</option><option>Last 30 days</option></select>}><ResponsiveContainer width="100%" height="100%"><LineChart data={cpuData}><CartesianGrid stroke="var(--border)" strokeDasharray="3 3"/><XAxis dataKey="time" stroke="var(--muted)"/><YAxis stroke="var(--muted)" unit="%"/><Tooltip contentStyle={tooltip}/><Line type="monotone" dataKey="value" stroke="#6d7bf7" strokeWidth={2.5} dot={{r:3,fill:'#6d7bf7'}}/></LineChart></ResponsiveContainer></ChartCard>
      <ChartCard title="Memory Usage" subtitle="Demo allocation average" action={<select className="chart-filter" value={range} onChange={e=>setRange(e.target.value)}><option>Last 24 hours</option><option>Last 7 days</option><option>Last 30 days</option></select>}><ResponsiveContainer width="100%" height="100%"><AreaChart data={memoryData}><defs><linearGradient id="memoryFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c7d6" stopOpacity={.35}/><stop offset="95%" stopColor="#22c7d6" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="var(--border)" strokeDasharray="3 3"/><XAxis dataKey="time" stroke="var(--muted)"/><YAxis stroke="var(--muted)" unit="%"/><Tooltip contentStyle={tooltip}/><Area type="monotone" dataKey="value" stroke="#22c7d6" fill="url(#memoryFill)" strokeWidth={2.5}/></AreaChart></ResponsiveContainer></ChartCard>
      <ChartCard title="Network Traffic" subtitle="Inbound and outbound throughput" action={<select className="chart-filter" value={range} onChange={e=>setRange(e.target.value)}><option>Last 24 hours</option><option>Last 7 days</option><option>Last 30 days</option></select>}><ResponsiveContainer width="100%" height="100%"><BarChart data={networkData}><CartesianGrid stroke="var(--border)" strokeDasharray="3 3"/><XAxis dataKey="time" stroke="var(--muted)"/><YAxis stroke="var(--muted)"/><Tooltip contentStyle={tooltip}/><Bar dataKey="inbound" fill="#6574f7" radius={[3,3,0,0]}/><Bar dataKey="outbound" fill="#22b6c9" radius={[3,3,0,0]}/></BarChart></ResponsiveContainer></ChartCard>
      <ChartCard title="Server Health" subtitle="Current demo status distribution"><div className="donut-wrap"><ResponsiveContainer width="58%" height="100%"><PieChart><Pie data={health} dataKey="value" innerRadius={52} outerRadius={74} paddingAngle={3}>{health.map(h=><Cell key={h.name} fill={h.color}/>)}</Pie><Tooltip contentStyle={tooltip}/></PieChart></ResponsiveContainer><div className="donut-legend">{health.map(h=><div key={h.name}><span><i style={{background:h.color}}/>{h.name}</span><strong>{h.value}</strong></div>)}</div></div></ChartCard>
    </div>
    <ServerTable servers={servers} onEdit={server=>{setEditing(server);setModal(true)}} onDelete={deleteServer}/>
    <div className="bottom-grid"><AlertList alerts={alerts}/><section className="list-card"><header><div><h3>Recent activity</h3><p>Latest infrastructure events</p></div></header><div className="activity-list">{activities.slice(0,5).map(a=><div className="activity-row" key={a.id}><div className="activity-icon">{a.type.slice(0,1)}</div><div><strong>{a.title}</strong><small>{a.detail}</small></div><time>{a.time}</time></div>)}</div></section></div>
    <AddServerModal open={modal} onClose={()=>{setModal(false);setEditing(null)}} server={editing} servers={servers} onSave={async data=>{const result=editing?await updateServer(data):await addServer(data);if(result?.ok){setModal(false);setEditing(null);}return result;}}/>
  </>;
}