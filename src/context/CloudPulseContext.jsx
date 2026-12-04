import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { fetchContainers, createContainer, updateContainer, deleteContainer } from '../services/containerService';
import { fetchAlerts, updateAlert as updateAlertDb } from '../services/alertService';
import { fetchActivity, recordActivity } from '../services/activityService';

const CloudPulseContext = createContext(null);

function isAuthError(error) {
  const message = `${error?.message || ''} ${error?.details || ''}`.toLowerCase();
  return error?.status === 401 || error?.code === 'PGRST301' || message.includes('jwt') || message.includes('session') || message.includes('not authenticated');
}

function databaseErrorMessage(error) {
  if (isAuthError(error)) return 'Your session has expired. Please sign in again.';
  if (error?.code === '23505') return 'A server with this name or IP address already exists.';
  if (error?.code === '42501') return 'You do not have permission to change this server.';
  if (error?.code === 'PGRST116') return 'The server could not be found or you may no longer have access.';
  return error?.message || 'The database request failed. Please try again.';
}

function mapServer(row) {
  const checkedAt = row.updated_at || row.created_at;
  return {
    ...row,
    ip: row.ip_address ?? row.ip ?? '',
    cpu: Number(row.cpu_percent ?? row.cpu ?? 0),
    memory: Number(row.memory_percent ?? row.memory ?? 0),
    checked: checkedAt ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(checkedAt)) : 'Just now',
  };
}

export function CloudPulseProvider({ children }) {
  const { session, user } = useAuth();
  const [servers, setServers] = useState([]);
  const [serversLoading, setServersLoading] = useState(true);
  const [serversError, setServersError] = useState('');
  const [serversSuccess, setServersSuccess] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [activities, setActivities] = useState([]);
  const [containers, setContainers] = useState([]);
  const [containersLoading, setContainersLoading] = useState(true);
  const [alertsLoading, setAlertsLoading] = useState(true);
  const [activityLoading, setActivityLoading] = useState(true);

  const addActivity = useCallback(async (title, detail, type = 'Infrastructure') => {
    if (!user) return;
    try {
      await recordActivity(user.id, { title, detail, type });
      const rows = await fetchActivity(user.id);
      setActivities(rows.map(row => ({
        ...row,
        time: row.created_at ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(row.created_at)) : 'Just now',
      })));
    } catch (error) {
      setServersError(databaseErrorMessage(error));
    }
  }, [user]);

  const refreshServers = useCallback(async () => {
    setServersLoading(true);
    setServersError('');
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      const activeSession = sessionData?.session;
      if (sessionError || !activeSession?.user) {
        setServers([]);
        setServersError('Your session has expired. Please sign in again.');
        return false;
      }
      const { data, error } = await supabase
        .from('servers')
        .select('*')
        .eq('user_id', activeSession.user.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      setServers((data || []).map(mapServer));
      return true;
    } catch (error) {
      setServers([]);
      setServersError(databaseErrorMessage(error));
      return false;
    } finally {
      setServersLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!session || !user) {
      setServers([]);
      setServersLoading(false);
      return;
    }
    refreshServers();
  }, [session, user, refreshServers]);

  const addServer = async data => {
    setServersSuccess('');
    setServersError('');
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      const activeSession = sessionData?.session;
      if (sessionError || !activeSession?.user) throw new Error('Your session has expired. Please sign in again.');
      const payload = {
        user_id: activeSession.user.id,
        name: data.name.trim(),
        ip_address: data.ip.trim(),
        region: data.region,
        cpu_percent: Number(data.cpu),
        memory_percent: Number(data.memory),
        status: data.status,
      };
      const { error } = await supabase.from('servers').insert(payload).select('*').single();
      if (error) throw error;
      await refreshServers();
      setServersSuccess('Server added successfully.');
      addActivity('Server added', `${payload.name} joined the fleet`, 'Infrastructure');
      return { ok: true };
    } catch (error) {
      const message = databaseErrorMessage(error);
      setServersError(message);
      return { ok: false, error: message };
    }
  };

  const updateServer = async data => {
    setServersSuccess('');
    setServersError('');
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      const activeSession = sessionData?.session;
      if (sessionError || !activeSession?.user) throw new Error('Your session has expired. Please sign in again.');
      const payload = {
        name: data.name.trim(),
        ip_address: data.ip.trim(),
        region: data.region,
        cpu_percent: Number(data.cpu),
        memory_percent: Number(data.memory),
        status: data.status,
      };
      const { error } = await supabase.from('servers').update(payload).eq('id', data.id).eq('user_id', activeSession.user.id).select('*').single();
      if (error) throw error;
      await refreshServers();
      setServersSuccess('Server updated successfully.');
      addActivity('Server updated', `${payload.name} configuration changed`, 'Infrastructure');
      return { ok: true };
    } catch (error) {
      const message = databaseErrorMessage(error);
      setServersError(message);
      return { ok: false, error: message };
    }
  };

  const deleteServer = async id => {
    setServersSuccess('');
    setServersError('');
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      const activeSession = sessionData?.session;
      if (sessionError || !activeSession?.user) throw new Error('Your session has expired. Please sign in again.');
      const server = servers.find(item => item.id === id);
      const { error } = await supabase.from('servers').delete().eq('id', id).eq('user_id', activeSession.user.id);
      if (error) throw error;
      await refreshServers();
      setServersSuccess('Server deleted successfully.');
      if (server) addActivity('Server removed', `${server.name} was removed from the fleet`, 'Infrastructure');
      return { ok: true };
    } catch (error) {
      const message = databaseErrorMessage(error);
      setServersError(message);
      return { ok: false, error: message };
    }
  };

  const clearServerMessages = useCallback(() => {
    setServersError('');
    setServersSuccess('');
  }, []);

  const updateAlert = async (id, status) => {
    if (!user) return { ok: false, error: 'Your session has expired.' };
    const alert = alerts.find(item => item.id === id);
    try {
      await updateAlertDb(user.id, id, { status });
      await refreshAlerts();
      await addActivity(`Alert ${status.toLowerCase()}`, `${alert?.title || 'Alert'} on ${alert?.server || 'an asset'}`, 'Alert');
      return { ok: true };
    } catch (error) {
      const message = databaseErrorMessage(error);
      setServersError(message);
      return { ok: false, error: message };
    }
  };

  const mapActivity = row => ({
    ...row,
    time: row.created_at ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(row.created_at)) : 'Just now',
  });

  const mapAlert = row => ({
    ...row,
    server: row.server_name || row.server || 'Unassigned',
    time: row.created_at ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(row.created_at)) : 'Just now',
  });

  const refreshContainers = useCallback(async () => {
    if (!user) return;
    setContainersLoading(true);
    try { setContainers(await fetchContainers(user.id)); }
    catch (error) { setServersError(databaseErrorMessage(error)); }
    finally { setContainersLoading(false); }
  }, [user]);

  const refreshAlerts = useCallback(async () => {
    if (!user) return;
    setAlertsLoading(true);
    try { setAlerts((await fetchAlerts(user.id)).map(mapAlert)); }
    catch (error) { setServersError(databaseErrorMessage(error)); }
    finally { setAlertsLoading(false); }
  }, [user]);

  const refreshActivity = useCallback(async () => {
    if (!user) return;
    setActivityLoading(true);
    try { setActivities((await fetchActivity(user.id)).map(mapActivity)); }
    catch (error) { setServersError(databaseErrorMessage(error)); }
    finally { setActivityLoading(false); }
  }, [user]);

  useEffect(() => {
    if (!session || !user) return;
    refreshContainers();
    refreshAlerts();
    refreshActivity();
  }, [session, user, refreshContainers, refreshAlerts, refreshActivity]);

  const addContainer = async data => {
    if (!user) return { ok: false, error: 'Your session has expired.' };
    try {
      await createContainer(user.id, data);
      await refreshContainers();
      await addActivity('Container registered', `${data.name} joined the inventory`, 'Container');
      return { ok: true };
    } catch (error) {
      const message = databaseErrorMessage(error);
      return { ok: false, error: message };
    }
  };

  const editContainer = async (id, data) => {
    if (!user) return { ok: false, error: 'Your session has expired.' };
    try {
      await updateContainer(user.id, id, data);
      await refreshContainers();
      await addActivity('Container updated', `${data.name} configuration changed`, 'Container');
      return { ok: true };
    } catch (error) {
      const message = databaseErrorMessage(error);
      return { ok: false, error: message };
    }
  };

  const removeContainer = async id => {
    if (!user) return { ok: false, error: 'Your session has expired.' };
    const container = containers.find(item => item.id === id);
    try {
      await deleteContainer(user.id, id);
      await refreshContainers();
      await addActivity('Container removed', `${container?.name || 'Container'} was removed`, 'Container');
      return { ok: true };
    } catch (error) {
      const message = databaseErrorMessage(error);
      return { ok: false, error: message };
    }
  };

  const value = useMemo(() => ({
    servers, serversLoading, serversError, serversSuccess, refreshServers, clearServerMessages,
    alerts, alertsLoading, refreshAlerts,
    activities, activityLoading, refreshActivity,
    containers, containersLoading, refreshContainers,
    addServer, updateServer, deleteServer, updateAlert, addActivity,
    addContainer, editContainer, removeContainer,
  }), [servers, serversLoading, serversError, serversSuccess, refreshServers, clearServerMessages, alerts, alertsLoading, refreshAlerts, activities, activityLoading, refreshActivity, containers, containersLoading, refreshContainers]);
  return <CloudPulseContext.Provider value={value}>{children}</CloudPulseContext.Provider>;
}

export function useCloudPulse() {
  const context = useContext(CloudPulseContext);
  if (!context) throw new Error('useCloudPulse must be used within CloudPulseProvider');
  return context;
}
