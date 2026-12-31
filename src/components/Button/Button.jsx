import { Link } from 'react-router-dom'
import './Button.css'

// כפתור אחיד לכל האפליקציה.
// variant קובע את הסגנון: primary, secondary, success, danger או contact.
// אם מעבירים to, הכפתור מוביל לעמוד אחר. אם לא, הוא כפתור רגיל.
function Button({ variant = 'primary', to, children, ...rest }) {
  const className = `button button--${variant}`

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  )
}

export default Button
