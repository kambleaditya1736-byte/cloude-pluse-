import { useEffect, useState } from 'react';
import ServerTable from '../components/ServerTable';
import AddServerModal from '../components/AddServerModal';
import { useCloudPulse } from '../context/CloudPulseContext';

export default function Servers(){
  const {servers, serversLoading, serversError, serversSuccess, refreshServers, clearServerMessages, addServer, updateServer, deleteServer}=useCloudPulse();
  const [modal,setModal]=useState(false);
  const [editing,setEditing]=useState(null);
  const [deleting,setDeleting]=useState(false);

  useEffect(() => () => clearServerMessages(), [clearServerMessages]);

  const saveServer = async data => {
    const result = editing ? await updateServer(data) : await addServer(data);
    if (result?.ok) {
      setModal(false);
      setEditing(null);
    }
    return result;
  };

  const removeServer = async id => {
    setDeleting(true);
    await deleteServer(id);
    setDeleting(false);
  };

  return <>
    <div className="page-header">
      <div>
        <h1>Servers</h1>
        <p>Manage and monitor every server in your fleet.</p>
      </div>
      <div className="header-actions">
        <button className="secondary-button" onClick={refreshServers} disabled={serversLoading}>Refresh inventory</button>
        <button className="primary-button" onClick={()=>{setEditing(null);setModal(true)}}>+ Add Server</button>
      </div>
    </div>
    {serversSuccess && <div className="success-state server-state" role="status">{serversSuccess}</div>}
    {serversError && <div className="auth-message error server-state" role="alert">{serversError}</div>}
    {serversLoading ? <div className="loading-state" role="status">Loading server inventory…</div> : (
      <ServerTable
        servers={servers}
        onEdit={server=>{setEditing(server);setModal(true)}}
        onDelete={removeServer}
      />
    )}
    {deleting && <div className="loading-state" role="status">Deleting server…</div>}
    <AddServerModal open={modal} onClose={()=>{setModal(false);setEditing(null)}} server={editing} servers={servers} onSave={saveServer}/>
  </>;
}