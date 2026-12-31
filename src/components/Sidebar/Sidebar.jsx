import { NavLink } from 'react-router-dom'
import { currentUser } from '../../data/mockData.js'
import './Sidebar.css'

// כל פריט בתפריט: לאן הוא מוביל, מה כתוב עליו, ואיך מציירים את האייקון שלו
const navItems = [
  {
    to: '/today',
    label: 'היום',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
      </>
    ),
  },
  {
    to: '/leads',
    label: 'כל הפניות',
    icon: <path d="M4 6h16M4 12h16M4 18h16" />,
  },
  {
    to: '/settings',
    label: 'צוות והגדרות',
    ownerOnly: true,
    icon: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 4a4 4 0 0 1 0 8M19 15c2 1 3 3 3 6" />
      </>
    ),
  },
  {
    to: '/profile',
    label: 'פרופיל',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
      </>
    ),
  },
]

function Sidebar() {
  const visibleItems = navItems.filter(
    (item) => !item.ownerOnly || currentUser.role === 'owner',
  )

  return (
    <aside className="sidebar">
      <div className="sidebar__logo" dir="ltr">
        FollowUpPulse
      </div>

      <nav className="sidebar__nav" aria-label="תפריט ראשי">
        {visibleItems.map((item) => (
          // NavLink מוסיף לבד את המחלקה active לפריט של העמוד הנוכחי
          <NavLink key={item.to} to={item.to} className="sidebar__link">
            <svg className="sidebar__icon" viewBox="0 0 24 24" aria-hidden="true">
              {item.icon}
            </svg>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__user">
        {currentUser.name} · {currentUser.businessName}
      </div>
    </aside>
  )
}

export default Sidebar
