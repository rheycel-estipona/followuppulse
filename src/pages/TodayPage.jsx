import Button from '../components/Button/Button.jsx'
import LeadRow from '../components/LeadRow/LeadRow.jsx'
import PageHeader from '../components/PageHeader/PageHeader.jsx'
import StatCard from '../components/StatCard/StatCard.jsx'
import { currentUser, leads, stats, todayLabel } from '../data/mockData.js'
import { formatCurrency } from '../utils/format.js'
import './TodayPage.css'

// \u00a0 הוא רווח שלא נשבר, כדי שבטלפון הברכה תרד לשורה הבאה בשלמותה
const greeting = `בוקר\u00a0טוב,\u00a0${currentUser.name}`

const overdueLeads = leads.filter((lead) => lead.daysOverdue > 0)
const todayLeads = leads.filter((lead) => lead.daysOverdue === 0)

function TodayPage() {
  return (
    <>
      <PageHeader title="היום" subtitle={`${todayLabel} · ${greeting}`}>
        <Button to="/leads/new">+ פנייה חדשה</Button>
      </PageHeader>

      <section className="today__stats" aria-label="סיכום">
        <StatCard value={todayLeads.length} label="פולואפים להיום" />
        <StatCard value={overdueLeads.length} label="באיחור" highlight />
        <StatCard
          value={formatCurrency(stats.openQuotesTotal)}
          label="בהצעות פתוחות"
        />
        <StatCard value={`${stats.closeRate}%`} label="אחוז סגירה החודש" />
      </section>

      <section className="today__section">
        <h2>
          באיחור ({overdueLeads.length})
        </h2>
        <ul className="lead-list">
          {overdueLeads.map((lead) => (
            <LeadRow key={lead.id} lead={lead} />
          ))}
        </ul>
      </section>

      <section className="today__section">
        <h2>
          להיום ({todayLeads.length})
        </h2>
        <ul className="lead-list">
          {todayLeads.map((lead) => (
            <LeadRow key={lead.id} lead={lead} />
          ))}
        </ul>
      </section>
    </>
  )
}

export default TodayPage
