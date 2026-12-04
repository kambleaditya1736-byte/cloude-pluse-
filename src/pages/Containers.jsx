import { useState } from 'react';
import { Boxes, Search, MoreHorizontal, X } from 'lucide-react';
import { useCloudPulse } from '../context/CloudPulseContext';

export default function Containers(){
  const {containers,addActivity}=useCloudPulse();
  const [query,setQuery]=useState('');
  const [status,setStatus]=useState('All');
  const [details,setDetails]=useState(null);
  const filtered=containers.filter(c=>(status==='All'||c.status===status)&&`${c.name} ${c.image}`.toLowerCase().includes(query.toLowerCase()));
  const action=(name,container)=>{addActivity(name,`${container.name} details viewed`, 'Container');setDetails(null)};

  return <>
    <div className="page-header"><div><h1>Containers</h1><p>Kubernetes workloads and container status.</p></div></div>
    <section className="table-card"><header className="table-toolbar"><div><h3>Container inventory <span className="demo-label">Demo</span></h3><p>{filtered.length} services</p></div><div className="table-tools"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search containers"/></label><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Running</option><option>Warning</option><option>Critical</option></select></div></header>
      <div className="container-grid">{filtered.map(c=><article className="container-card" key={c.id}><div className="container-card-head"><div className="container-icon"><Boxes size={18}/></div><span className={`badge ${c.status.toLowerCase()}`}><i/>{c.status}</span></div><h3>{c.name}</h3><code>{c.image}</code><div className="container-stats"><div><small>Replicas</small><strong>{c.nodes}</strong></div><div><small>CPU</small><strong>{c.cpu}%</strong></div><div><small>Memory</small><strong>{c.memory}</strong></div></div><button className="secondary-button container-action" onClick={()=>setDetails(c)}><MoreHorizontal size={15}/> Details & actions</button></article>)}</div>
      {filtered.length===0&&<div className="empty-state">No containers match this filter.</div>}
    </section>
    {details&&<div className="modal-backdrop" onMouseDown={event=>event.target===event.currentTarget&&setDetails(null)}><section className="modal-card detail-modal" role="dialog"><header><div><h2>{details.name}</h2><p>{details.image}</p></div><button className="icon-button" onClick={()=>setDetails(null)}><X size={18}/></button></header><div className="detail-grid"><div><small>Replicas</small><strong>{details.nodes}</strong></div><div><small>Status</small><span className={`badge ${details.status.toLowerCase()}`}><i/> {details.status}</span></div><div><small>CPU</small><strong>{details.cpu}%</strong></div><div><small>Memory</small><strong>{details.memory}</strong></div></div><footer><button className="secondary-button" disabled title="Destructive container operations are disabled">Restart disabled</button><button className="primary-button" onClick={()=>action('Container details viewed',details)}>View details</button></footer></section></div>}
  </>;
}