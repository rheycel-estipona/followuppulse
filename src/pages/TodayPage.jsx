import Button from '../components/Button/Button.jsx'
import PageHeader from '../components/PageHeader/PageHeader.jsx'
import { currentUser, todayLabel } from '../data/mockData.js'

// \u00a0 הוא רווח שלא נשבר, כדי שבטלפון הברכה תרד לשורה הבאה בשלמותה
const greeting = `בוקר\u00a0טוב,\u00a0${currentUser.name}`

function TodayPage() {
  return (
    <PageHeader title="היום" subtitle={`${todayLabel} · ${greeting}`}>
      <Button to="/leads/new">+ פנייה חדשה</Button>
    </PageHeader>
  )
}

export default TodayPage
