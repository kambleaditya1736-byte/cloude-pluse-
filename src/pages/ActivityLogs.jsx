import { useState } from 'react';
import { Search } from 'lucide-react';
import { useCloudPulse } from '../context/CloudPulseContext';

export default function ActivityLogs(){
  const {activities}=useCloudPulse();
  const [query,setQuery]=useState('');
  const [type,setType]=useState('All');
  const types=['All',...new Set(activities.map(a=>a.type))];
  const filtered=activities.filter(a=>(type==='All'||a.type===type)&&`${a.title} ${a.detail} ${a.type}`.toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="page-header"><div><h1>Activity Logs</h1><p>Chronological record of infrastructure events.</p></div></div>
    <section className="list-card log-card"><header><div><h3>System activity</h3><p>{filtered.length} events</p></div><div className="table-tools"><label className="filter-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search events"/></label><select value={type} onChange={e=>setType(e.target.value)}>{types.map(item=><option key={item}>{item}</option>)}</select></div></header><div className="activity-list">{filtered.map(a=><div className="activity-row" key={a.id}><div className="activity-icon">{a.type.slice(0,1)}</div><div><strong>{a.title}</strong><small>{a.detail}</small></div><span className="log-type">{a.type}</span><time>{a.time}</time></div>)}</div>{filtered.length===0&&<div className="empty-state">No matching activity.</div>}</section>
  </>;
}