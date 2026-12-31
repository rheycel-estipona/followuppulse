import { Link } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import ChannelButton from '../ChannelButton/ChannelButton.jsx'
import Icon from '../Icon/Icon.jsx'
import StatusTag from '../StatusTag/StatusTag.jsx'
import { formatCurrency, formatOverdue } from '../../utils/format.js'
import './LeadRow.css'

// שורה אחת ברשימת הפניות. lead הוא הפנייה שמציגים.
function LeadRow({ lead }) {
  const isOverdue = lead.daysOverdue > 0

  return (
    <li className={isOverdue ? 'lead-row lead-row--overdue' : 'lead-row'}>
      <h3 className="lead-row__name">
        {/* הקישור נמתח על כל השורה, ולכן לחיצה בכל מקום פותחת את כרטיס הלקוח */}
        <Link to={`/leads/${lead.id}`} className="lead-row__link">
          {lead.name}
        </Link>
      </h3>
      <p className="lead-row__request">{lead.request}</p>

      <div className="lead-row__tag">
        <StatusTag overdue={isOverdue}>
          {isOverdue ? formatOverdue(lead.daysOverdue) : 'היום'}
        </StatusTag>
      </div>

      <p className="lead-row__note">
        <Icon name="chat" />
        {lead.lastNote}
      </p>

      {lead.amount ? (
        <p className="lead-row__amount">{formatCurrency(lead.amount)}</p>
      ) : (
        <p className="lead-row__amount lead-row__amount--none">אין הצעה</p>
      )}

      <div className="lead-row__actions">
        <ChannelButton channel={lead.channel} />
        <Button variant="secondary">דחה ▾</Button>
        <Button variant="success">✓ בוצע</Button>
      </div>
    </li>
  )
}

export default LeadRow
