import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, Menu, PanelLeftClose, PanelLeftOpen, Search, Sun, Moon, Settings, LogOut } from 'lucide-react';
import { useCloudPulse } from '../context/CloudPulseContext';
import { useAuth } from '../context/AuthContext';

export default function Topbar({ collapsed, setCollapsed, setMobileOpen, theme, setTheme }) {
  const navigate=useNavigate();
  const {servers,alerts}=useCloudPulse();
  const {user,profile,signOut}=useAuth();
  const [env,setEnv]=useState(()=>localStorage.getItem('cloudpulse-environment')||'Production');
  const [query,setQuery]=useState('');
  const [notifications,setNotifications]=useState(false);
  const [profileMenu,setProfileMenu]=useState(false);
  const profileData=useMemo(()=>{try{return JSON.parse(localStorage.getItem('cloudpulse-profile'))}catch{return null}},[]);
  const displayName=profile?.full_name || profile?.name || user?.user_metadata?.full_name || user?.email || profileData?.name || 'CloudPulse User';
  const initials=displayName.split(' ').map(part=>part[0]).join('').slice(0,2).toUpperCase();
  const searchItems=[...servers.map(s=>({label:s.name,type:'Server',path:'/servers'})),...alerts.map(a=>({label:a.title,type:'Alert',path:'/alerts'}))];
  const results=query.trim()?searchItems.filter(item=>item.label.toLowerCase().includes(query.toLowerCase())).slice(0,6):[];
  const openEnvironment=value=>{setEnv(value);localStorage.setItem('cloudpulse-environment',value)};
  const handleSignOut=async()=>{await signOut();setProfileMenu(false);navigate('/settings')};

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button>
        <button className="icon-button collapse-button" aria-label="Collapse sidebar" onClick={()=>setCollapsed(!collapsed)}>
          {collapsed?<PanelLeftOpen size={19}/>:<PanelLeftClose size={19}/>}</button>
        <div className="page-heading"><span>{env}</span><strong>Cloud Operations</strong></div>
      </div>
      <div className="topbar-actions">
        <div className="global-search-wrap">
          <label className="global-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search infrastructure..." aria-label="Global search"/></label>
          {query&&<div className="search-results">{results.length?results.map((item,index)=><button key={`${item.type}-${index}`} onClick={()=>{navigate(item.path);setQuery('')}}><span>{item.type}</span><strong>{item.label}</strong></button>):<p>No results found</p>}</div>}
        </div>
        <select className="environment-select" value={env} onChange={e=>openEnvironment(e.target.value)} aria-label="Environment">
          <option>Development</option><option>Staging</option><option>Production</option>
        </select>
        <button className="icon-button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} title="Toggle theme">
          {theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
        <div className="dropdown-wrap">
          <button className="icon-button notification-button" aria-label="Notifications" onClick={()=>setNotifications(!notifications)}><Bell size={18}/>{alerts.some(a=>a.status!=='Resolved')&&<i/>}</button>
          {notifications&&<div className="dropdown notification-dropdown"><h4>Notifications</h4>{alerts.slice(0,4).map(a=><button key={a.id} onClick={()=>{navigate('/alerts');setNotifications(false)}}><b>{a.severity}:</b> {a.title}<small>{a.server} · {a.time}</small></button>)}</div>}
        </div>
        <div className="dropdown-wrap">
          <button className="profile-button" onClick={()=>setProfileMenu(!profileMenu)}><div className="avatar">{initials}</div><div><strong>{displayName}</strong><small>Platform Admin</small></div><ChevronDown size={15}/></button>
          {profileMenu&&<div className="dropdown profile-dropdown"><button onClick={()=>{navigate('/settings');setProfileMenu(false)}}><Settings size={14}/> Account settings</button><button onClick={handleSignOut}><LogOut size={14}/> Log out</button></div>}
        </div>
      </div>
    </header>
  );
}