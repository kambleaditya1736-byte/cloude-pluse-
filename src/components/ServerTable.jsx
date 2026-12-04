import { useMemo, useState } from 'react';
import { MoreHorizontal, Search, ArrowUpDown, Eye, Pencil, Trash2, X } from 'lucide-react';

export default function ServerTable({ servers, onEdit, onDelete }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('name');
  const [menu, setMenu] = useState(null);
  const [details, setDetails] = useState(null);

  const getIp = server => server.ip_address ?? server.ip ?? '';
  const getCpu = server => server.cpu_percent ?? server.cpu ?? 0;
  const getMemory = server => server.memory_percent ?? server.memory ?? 0;

  const filtered = useMemo(() => servers
    .filter(s => (!query || `${s.name} ${getIp(s)} ${s.region}`.toLowerCase().includes(query.toLowerCase())) && (status === 'All' || s.status === status))
    .sort((a,b) => {
      const aValue = sort === 'ip' ? getIp(a) : sort === 'cpu' ? getCpu(a) : sort === 'memory' ? getMemory(a) : a[sort];
      const bValue = sort === 'ip' ? getIp(b) : sort === 'cpu' ? getCpu(b) : sort === 'memory' ? getMemory(b) : b[sort];
      return typeof aValue === 'number' ? bValue-aValue : String(aValue ?? '').localeCompare(String(bValue ?? ''));
    }), [servers,query,status,sort]);

  const remove = async server => {
    if (window.confirm(`Delete ${server.name}? This action cannot be undone.`)) {
      await onDelete?.(server.id);
      setMenu(null);
    }
  };

  return <section className="table-card">
    <header className="table-toolbar"><div><h3>Infrastructure health</h3><p>{filtered.length} monitored servers</p></div><div className="table-tools"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search servers" /></label><select aria-label="Filter server status" value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Healthy</option><option>Warning</option><option>Critical</option></select></div></header>
    <div className="table-scroll">
      <table><thead><tr>{[['name','Server Name'],['ip','IP Address'],['region','Region'],['cpu','CPU Usage'],['memory','Memory Usage'],['status','Status'],['checked','Last Checked']].map(([key,label])=><th key={key}><button onClick={()=>setSort(key)}>{label}<ArrowUpDown size={12}/></button></th>)}<th>Actions</th></tr></thead><tbody>{filtered.map(s=><tr key={s.id}><td><div className="server-name"><div className="server-avatar">{s.name.slice(0,2).toUpperCase()}</div><strong>{s.name}</strong></div></td><td>{getIp(s)}</td><td>{s.region}</td><td><div className="usage"><span><i style={{width:`${getCpu(s)}%`}} /></span><b>{getCpu(s)}%</b></div></td><td><div className="usage"><span><i style={{width:`${getMemory(s)}%`}} /></span><b>{getMemory(s)}%</b></div></td><td><span className={`badge ${s.status.toLowerCase()}`}><i />{s.status}</span></td><td>{s.checked}</td><td><div className="action-menu-wrap"><button className="row-action" aria-label={`Actions for ${s.name}`} onClick={()=>setMenu(menu===s.id?null:s.id)}><MoreHorizontal size={17}/></button>{menu===s.id&&<div className="action-menu"><button onClick={()=>{setDetails(s);setMenu(null)}}><Eye size={14}/>View details</button>{onEdit&&<button onClick={()=>{onEdit(s);setMenu(null)}}><Pencil size={14}/>Edit server</button>}{onDelete&&<button className="danger-action" onClick={()=>remove(s)}><Trash2 size={14}/>Delete server</button>}</div>}</div></td></tr>)}</tbody></table>
      {filtered.length === 0 && <div className="empty-state">{servers.length === 0 ? 'No servers yet. Add your first server to begin monitoring.' : 'No servers match this filter.'}</div>}
    </div>
    {details&&<div className="modal-backdrop" onMouseDown={event=>event.target===event.currentTarget&&setDetails(null)}><section className="modal-card detail-modal" role="dialog"><header><div><h2>{details.name}</h2><p>Server details</p></div><button className="icon-button" onClick={()=>setDetails(null)} aria-label="Close"><X size={18}/></button></header><div className="detail-grid"><div><small>IP Address</small><strong>{getIp(details)}</strong></div><div><small>Region</small><strong>{details.region}</strong></div><div><small>CPU Usage</small><strong>{getCpu(details)}%</strong></div><div><small>Memory Usage</small><strong>{getMemory(details)}%</strong></div><div><small>Health</small><span className={`badge ${details.status.toLowerCase()}`}><i/> {details.status}</span></div><div><small>Last Checked</small><strong>{details.checked}</strong></div></div></section></div>}
  </section>;
}