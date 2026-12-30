import Sidebar from '../Sidebar/Sidebar.jsx'
import './AppLayout.css'

// המסגרת של העמודים הפנימיים: התפריט בצד, והעמוד עצמו (children) לידו
function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-layout__content">{children}</main>
    </div>
  )
}

export default AppLayout
