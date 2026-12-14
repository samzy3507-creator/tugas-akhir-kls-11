export default function StatCard({ label, value, icon: Icon, tone = 'cream', trend }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-icon"><Icon size={20} /></div>
      <div>
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{value}</strong>
        {trend && <small>{trend}</small>}
      </div>
    </article>
  )
}
