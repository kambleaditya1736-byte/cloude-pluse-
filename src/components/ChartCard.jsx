export default function ChartCard({ title, subtitle, action, children, className = '' }) {
  return (
    <section className={`chart-card ${className}`}>
      <header><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>{action}</header>
      <div className="chart-body">{children}</div>
    </section>
  );
}