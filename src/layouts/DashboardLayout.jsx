import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('cloudpulse-theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('cloudpulse-theme', theme);
  }, [theme]);

  useEffect(() => {
    const syncTheme = () => {
      const savedTheme = localStorage.getItem('cloudpulse-theme');
      if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme);
    };
    window.addEventListener('storage', syncTheme);
    window.addEventListener('cloudpulse-theme-change', syncTheme);
    return () => {
      window.removeEventListener('storage', syncTheme);
      window.removeEventListener('cloudpulse-theme-change', syncTheme);
    };
  }, []);

  return (
    <div className={`dashboard-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      {mobileOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <div className="dashboard-main">
        <Topbar collapsed={collapsed} setCollapsed={setCollapsed} setMobileOpen={setMobileOpen} theme={theme} setTheme={setTheme} />
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  );
}