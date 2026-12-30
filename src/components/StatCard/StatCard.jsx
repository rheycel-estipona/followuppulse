import './StatCard.css'

// קוביית סיכום: מספר גדול ותווית. highlight צובע אותה בזהב, רק עבור "באיחור".
function StatCard({ value, label, highlight = false }) {
  return (
    <div className={highlight ? 'stat-card stat-card--highlight' : 'stat-card'}>
      <p className="stat-card__value">{value}</p>
      <p className="stat-card__label">{label}</p>
    </div>
  )
}

export default StatCard
