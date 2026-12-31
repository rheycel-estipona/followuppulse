// הופך מספר לסכום בשקלים, למשל 48500 ל-₪48,500
export function formatCurrency(amount) {
  return `₪${amount.toLocaleString('he-IL')}`
}

// הופך מספר ימים לטקסט של איחור בעברית תקינה
export function formatOverdue(days) {
  if (days === 1) return 'באיחור יום'
  if (days === 2) return 'באיחור יומיים'
  return `באיחור ${days} ימים`
}
