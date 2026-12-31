import './PageHeader.css'

// כותרת אחידה לכל עמוד פנימי: כותרת, שורת משנה, והפעולה הראשית (children)
function PageHeader({ title, subtitle, children }) {
  return (
    <header className="page-header">
      <div className="page-header__text">
        <h1>{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
      {children}
    </header>
  )
}

export default PageHeader
