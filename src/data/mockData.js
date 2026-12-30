// נתונים לדוגמה בלבד. אין כאן אנשים או עסקים אמיתיים.

export const currentUser = {
  name: 'רוני',
  businessName: 'שיפוצי רוני',
  role: 'owner', // 'owner' = בעל העסק, 'member' = עובד
}

// תאריך קבוע, כדי שהנתונים לדוגמה ("היום", "באיחור יומיים") תמיד יתאימו לו
export const todayLabel = 'יום שני, 21 בדצמבר'

// מספרי סיכום למסך "היום". מספר הפולואפים והאיחורים נספר ישירות מהרשימה leads.
export const stats = {
  openQuotesTotal: 48500, // בשקלים, סכום ההצעות הפתוחות ב-leads
  closeRate: 32, // באחוזים
}

// הפניות. daysOverdue: כמה ימים עברו ממועד הפולואפ (0 = היום).
// amount: סכום ההצעה בשקלים, או null אם עוד לא נשלחה הצעה.
export const leads = [
  {
    id: 1,
    name: 'דנה לוי',
    request: 'שיפוץ מטבח',
    lastNote: 'ביקשה לחשוב עד סוף השבוע',
    amount: 18000,
    channel: 'whatsapp',
    daysOverdue: 2,
  },
  {
    id: 2,
    name: 'משה כהן',
    request: 'החלפת ריצוף',
    lastNote: 'מחכה להצעה מעודכנת',
    amount: 9500,
    channel: 'phone',
    daysOverdue: 1,
  },
  {
    id: 3,
    name: 'יעל אברהם',
    request: 'צביעת דירה',
    lastNote: 'אמרה לחזור אליה ביום שני',
    amount: 6200,
    channel: 'whatsapp',
    daysOverdue: 0,
  },
  {
    id: 4,
    name: 'אבי מזרחי',
    request: 'שיפוץ אמבטיה',
    lastNote: 'ביקש תמונות מעבודות קודמות',
    amount: 14800,
    channel: 'sms',
    daysOverdue: 0,
  },
  {
    id: 5,
    name: 'נועה בר',
    request: 'סגירת מרפסת',
    lastNote: 'פנייה חדשה, לתאם ביקור למדידה',
    amount: null,
    channel: 'phone',
    daysOverdue: 0,
  },
]
