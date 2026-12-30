// הופך מספר לסכום בשקלים, למשל 48500 ל-₪48,500
export function formatCurrency(amount) {
  return `₪${amount.toLocaleString('he-IL')}`
}
