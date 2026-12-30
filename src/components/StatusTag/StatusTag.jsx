import './StatusTag.css'

// תגית קטנה. overdue צובע אותה בזהב, רק עבור "באיחור".
function StatusTag({ overdue = false, children }) {
  return (
    <span className={overdue ? 'status-tag status-tag--overdue' : 'status-tag'}>
      {children}
    </span>
  )
}

export default StatusTag
