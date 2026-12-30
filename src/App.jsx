import AppLayout from './components/AppLayout/AppLayout.jsx'
import TodayPage from './pages/TodayPage.jsx'

// בינתיים מוצג תמיד מסך "היום". בהמשך יוגדר כאן הניווט בין המסכים.
function App() {
  return (
    <AppLayout>
      <TodayPage />
    </AppLayout>
  )
}

export default App
