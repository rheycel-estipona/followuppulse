# CLAUDE.md – כללי הפרויקט FollowUpPulse

## מה הפרויקט
FollowUpPulse היא אפליקציית ווב בעברית לבעלי עסקים קטנים. כל בוקר היא מראה למי צריך לחזור היום (פולואפ ללקוחות), ומאפשרת ליצור קשר עם הלקוח בערוץ שהוא מעדיף (וואטסאפ, שיחה או SMS) בלחיצה אחת.

## שלב נוכחי: Frontend בלבד (שיעור 6)
- נתונים סטטיים בלבד (Dummy Data). אין Backend, אין Supabase, אין קריאות API, אין התחברות אמיתית.
- כל הנתונים לדוגמה נמצאים בקובץ אחד: `src/data/mockData.js`. אל תפזר נתונים בתוך הרכיבים.
- כפתורים כמו "שמור" או "כניסה" רק מנווטים לעמוד הבא, בלי לשמור שום דבר.

## טכנולוגיות
- Vite + React (JavaScript, לא TypeScript).
- ניווט: React Router (`react-router-dom`).
- עיצוב: CSS רגיל. בלי Tailwind ובלי ספריות UI.

## עיצוב – תמיד לפי DESIGN.md
- `DESIGN.md` בתיקיית השורש הוא מקור האמת לצבעים, פונטים, ריווח ורכיבים. קרא אותו לפני כל עבודת עיצוב.
- כל הצבעים, הגדלים, הריווחים והפינות מוגדרים כ-CSS Variables בקובץ `src/styles/globals.css`.
- אסור לכתוב ערכים קבועים (hardcoded) כמו `#2E395F` או `16px` בתוך רכיבים. תמיד `var(--color-primary)` וכו'.
- כיוון RTL: `<html lang="he" dir="rtl">`. פונט Heebo מ-Google Fonts.
- גודל טקסט מינימלי 16px בכל מקום.
- רספונסיבי: מותאם למחשב, וחייב להיראות טוב גם ברוחב 375px. מתחת ל-768px תפריט הצד הופך לתפריט תחתון והעמודות נערמות.
- צבע אדום רק לשגיאות. זהב רק לסימון "באיחור", ואף פעם לא כטקסט.

## מבנה תיקיות
```
src/
  main.jsx
  App.jsx              ← הגדרת ה-Routes
  styles/globals.css   ← CSS Variables + עיצוב בסיס
  data/mockData.js     ← נתונים לדוגמה
  components/          ← כל רכיב בתיקייה משלו: Sidebar/Sidebar.jsx + Sidebar.css
    Sidebar/ Footer/ PageHeader/ Button/ StatCard/ LeadRow/ ChannelButton/
    StatusTag/ FormField/ ChipSelect/ ErrorBanner/ AppLayout/
  pages/               ← עמוד אחד לכל URL
    LandingPage.jsx LoginPage.jsx SignupPage.jsx TodayPage.jsx
    LeadsPage.jsx LeadDetailsPage.jsx NewLeadPage.jsx ProfilePage.jsx ...
```

## כתובות (Routes)
| URL | עמוד |
|---|---|
| `/` | LandingPage |
| `/login` | LoginPage |
| `/signup` | SignupPage |
| `/forgot-password` | ForgotPasswordPage |
| `/join` | JoinTeamPage |
| `/onboarding` | BusinessSetupPage |
| `/today` | TodayPage |
| `/leads` | LeadsPage |
| `/leads/new` | NewLeadPage |
| `/leads/:id` | LeadDetailsPage |
| `/profile` | ProfilePage |
| `/settings` | TeamSettingsPage |
| `*` | NotFoundPage |

העמודים הפנימיים (מ-`/today` והלאה) עטופים ב-`AppLayout`, שכולל Sidebar ו-Footer. עמודי הכניסה (`/`, `/login`, `/signup` וכו') מציגים רק Footer.

## דרך עבודה
- עבוד על דבר אחד בכל פעם (רכיב אחד או עמוד אחד), ואז עצור כדי שאבדוק בדפדפן.
- אל תשנה קבצים שלא ביקשתי לשנות.
- הסבר בקצרה ובשפה פשוטה מה עשית ולמה. אני לומדת ואין לי רקע בתכנות.
- אחרי כל שלב שעובד, הצע לי הודעת commit קצרה באנגלית.
