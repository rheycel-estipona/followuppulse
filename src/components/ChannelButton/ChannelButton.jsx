import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'

// לכל ערוץ: הטקסט והאייקון שלו
const channels = {
  whatsapp: { label: 'וואטסאפ', icon: 'chat' },
  phone: { label: 'שיחה', icon: 'phone' },
  sms: { label: 'SMS', icon: 'message' },
}

// הכפתור הירוק שמשתנה לפי הערוץ שהלקוח מעדיף
function ChannelButton({ channel }) {
  const { label, icon } = channels[channel]

  return (
    <Button variant="contact">
      <Icon name={icon} />
      {label}
    </Button>
  )
}

export default ChannelButton
