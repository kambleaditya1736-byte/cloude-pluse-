export default function MetricCard({ title, value, change, icon: Icon, tone = 'blue', status }) {
  return (
    <article className="metric-card">
      <div className="metric-head"><div className={`metric-icon ${tone}`}><Icon size={19} /></div><span className="status-indicator"><i />{status}</span></div>
      <p>{title}</p><h3>{value}</h3>
      <small className={change?.startsWith('+') ? 'positive' : 'neutral'}>{change} <span>vs previous period</span></small>
    </article>
  );
}