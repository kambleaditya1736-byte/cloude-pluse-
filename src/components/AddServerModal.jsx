import { useEffect, useState } from 'react'; 
import { X } from 'lucide-react';

const empty = { name: '', ip: '', region: 'US East', cpu: 0, memory: 0, status: 'Healthy' };
const ipv4 = /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;

export default function AddServerModal({ open, onClose, onSave, servers = [], server = null }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(server ? { ...empty, ...server, ip: server.ip_address ?? server.ip ?? '' } : empty);
      setErrors({});
      setSaveError('');
    }
  }, [open, server]);
  if (!open) return null;

  const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async event => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Server name is required.';
    if (!form.ip.trim()) next.ip = 'IPv4 address is required.';
    else if (!ipv4.test(form.ip.trim())) next.ip = 'Enter a valid IPv4 address.';
    if (!form.region?.trim()) next.region = 'Region is required.';
    const cpu = Number(form.cpu);
    const memory = Number(form.memory);
    if (form.cpu === '' || !Number.isFinite(cpu) || cpu < 0 || cpu > 100) next.cpu = 'CPU must be between 0 and 100.';
    if (form.memory === '' || !Number.isFinite(memory) || memory < 0 || memory > 100) next.memory = 'Memory must be between 0 and 100.';
    const duplicateName = servers.some(item => item.id !== server?.id && item.name.toLowerCase() === form.name.trim().toLowerCase());
    const duplicateIp = servers.some(item => item.id !== server?.id && (item.ip_address ?? item.ip) === form.ip.trim());
    if (duplicateName) next.name = 'This server name already exists.';
    if (duplicateIp) next.ip = 'This IP address is already used.';
    setErrors(next);
    setSaveError('');
    if (Object.keys(next).length) return;

    setSaving(true);
    const result = await onSave?.({ ...form, name: form.name.trim(), ip: form.ip.trim(), cpu, memory });
    setSaving(false);
    if (result?.ok === false) setSaveError(result.error || 'Unable to save the server.');
  };

  return <div className="modal-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && !saving && onClose()}>
    <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="server-modal-title">
      <header><div><h2 id="server-modal-title">{server ? 'Edit server' : 'Add server'}</h2><p>{server ? 'Update server details and resources.' : 'Register a server in your fleet.'}</p></div><button className="icon-button" onClick={onClose} disabled={saving} aria-label="Close"><X size={18}/></button></header>
      <form onSubmit={submit} noValidate>
        {saveError && <div className="auth-message error" role="alert">{saveError}</div>}
        <div className="form-grid">
          <label>Server name<input name="name" value={form.name} onChange={change} placeholder="prod-api-02" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
          <label>IPv4 address<input name="ip" value={form.ip} onChange={change} placeholder="10.42.0.25" />{errors.ip && <small className="field-error">{errors.ip}</small>}</label>
          <label>Region<select name="region" value={form.region} onChange={change}><option>US East</option><option>US West</option><option>EU West</option><option>EU Central</option><option>Asia Pacific</option></select>{errors.region && <small className="field-error">{errors.region}</small>}</label>
          <label>Health status<select name="status" value={form.status} onChange={change}><option>Healthy</option><option>Warning</option><option>Critical</option></select></label>
          <label>CPU usage (%)<input name="cpu" type="number" min="0" max="100" value={form.cpu} onChange={change}/>{errors.cpu && <small className="field-error">{errors.cpu}</small>}</label>
          <label>Memory usage (%)<input name="memory" type="number" min="0" max="100" value={form.memory} onChange={change}/>{errors.memory && <small className="field-error">{errors.memory}</small>}</label>
        </div>
        <footer><button type="button" className="secondary-button" onClick={onClose} disabled={saving}>Cancel</button><button type="submit" className="primary-button" disabled={saving}>{saving ? 'Saving…' : server ? 'Save changes' : 'Add server'}</button></footer>
      </form>
    </section>
  </div>;
}

