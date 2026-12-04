import { useState } from 'react';
import { Search, Eye, X } from 'lucide-react';
import { useCloudPulse } from '../context/CloudPulseContext';

export default function Alerts(){
  const {alerts,updateAlert}=useCloudPulse();
  const [severity,setSeverity]=useState('All');
  const [status,setStatus]=useState('All');
  const [query,setQuery]=useState('');
  const [details,setDetails]=useState(null);
  const filtered=alerts.filter(a=>(severity==='All'||a.severity===severity)&&(status==='All'||a.status===status)&&`${a.title} ${a.server}`.toLowerCase().includes(query.toLowerCase()));
  const active=alerts.filter(a=>a.status==='Active'||a.status==='Investigating').length;

  return <>
    <div className="page-header"><div><h1>Alerts</h1><p>Review active and historical infrastructure alerts.</p></div><span className="alert-count"><b>{active}</b> open alerts</span></div>
    <section className="table-card"><header className="table-toolbar"><div><h3>Alert history</h3><p>{filtered.length} alerts</p></div><div className="table-tools"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search alerts"/></label><select aria-label="Severity filter" value={severity} onChange={e=>setSeverity(e.target.value)}><option>All</option><option>Critical</option><option>Warning</option><option>Info</option></select><select aria-label="Status filter" value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Active</option><option>Investigating</option><option>Acknowledged</option><option>Resolved</option></select></div></header>
      <div className="table-scroll"><table><thead><tr><th>Alert</th><th>Server</th><th>Severity</th><th>Status</th><th>Timestamp</th><th>Actions</th></tr></thead><tbody>{filtered.map(a=><tr key={a.id}><td><strong>{a.title}</strong></td><td>{a.server}</td><td><span className={`badge ${a.severity.toLowerCase()}`}><i/>{a.severity}</span></td><td><span className={`badge ${a.status.toLowerCase()}`}>{a.status}</span></td><td>{a.time}</td><td><div className="table-actions"><button className="row-action" aria-label="View alert" onClick={()=>setDetails(a)}><Eye size={16}/></button>{a.status==='Resolved'?<button className="text-action" onClick={()=>updateAlert(a.id,'Active')}>Reopen</button>:<button className="text-action" onClick={()=>updateAlert(a.id,a.status==='Acknowledged'?'Resolved':'Acknowledged')}>{a.status==='Acknowledged'?'Resolve':'Acknowledge'}</button>}</div></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-state">No alerts match this filter.</div>}</div>
    </section>
    {details&&<div className="modal-backdrop" onMouseDown={event=>event.target===event.currentTarget&&setDetails(null)}><section className="modal-card detail-modal" role="dialog"><header><div><h2>{details.title}</h2><p>{details.server}</p></div><button className="icon-button" onClick={()=>setDetails(null)}><X size={18}/></button></header><div className="detail-grid"><div><small>Severity</small><span className={`badge ${details.severity.toLowerCase()}`}><i/> {details.severity}</span></div><div><small>Status</small><strong>{details.status}</strong></div><div><small>Timestamp</small><strong>{details.time}</strong></div><div><small>Source</small><strong>Demo monitoring feed</strong></div></div><footer>{details.status==='Resolved'?<button className="secondary-button" onClick={()=>{updateAlert(details.id,'Active');setDetails(null)}}>Reopen alert</button>:<><button className="secondary-button" onClick={()=>{updateAlert(details.id,'Acknowledged');setDetails(null)}}>Acknowledge</button><button className="primary-button" onClick={()=>{updateAlert(details.id,'Resolved');setDetails(null)}}>Resolve</button></>}</footer></section></div>}
  </>;
}