import { NavLink } from 'react-router-dom';
import { Activity, Bell, Boxes, Gauge, LayoutDashboard, Server, Settings, ScrollText, Cloud } from 'lucide-react';

const links = [
  ['/overview', LayoutDashboard, 'Overview'], ['/infrastructure', Cloud, 'Infrastructure'], ['/servers', Server, 'Servers'],
  ['/containers', Boxes, 'Containers'], ['/monitoring', Activity, 'Monitoring'], ['/alerts', Bell, 'Alerts'],
  ['/activity', ScrollText, 'Activity Logs'], ['/settings', Settings, 'Settings']
];

export default function Sidebar({ collapsed, mobileOpen, onClose }) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><Gauge size={21} /></div>
        {!collapsed && <span>CloudPulse</span>}
      </div>
      <nav className="sidebar-nav">
        {links.map(([path, Icon, label]) => (
          <NavLink key={path} to={path} onClick={onClose} title={collapsed ? label : undefined}>
            <Icon size={19} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-status">
        <div className="status-dot" />
        {!collapsed && <div><small>System status</small><strong>Demo</strong></div>}
      </div>
    </aside>
  );
}