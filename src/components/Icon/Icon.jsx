import './Icon.css'

// ציורי קו קטנים. הצבע שלהם תמיד זהה לצבע הטקסט שלידם.
const shapes = {
  chat: <path d="M21 12a8 8 0 0 1-8 8H4l2-3.5A8 8 0 1 1 21 12Z" />,
  phone: (
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  ),
  message: <path d="M3 5h18v14H3ZM3 6l9 7 9-7" />,
}

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {shapes[name]}
    </svg>
  )
}

export default Icon
