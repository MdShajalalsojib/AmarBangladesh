import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Banner from './components/Banner/Banner.jsx'
import Explore from './components/Explore/Explore.jsx'

const pages = [
  { path: '/digital-atlas', en: 'Digital Atlas', bn: 'ডিজিটাল মানচিত্র' },
  { path: '/my-roots', en: 'My Roots', bn: 'আমার শিকড়' },
  { path: '/passport', en: 'Passport', bn: 'পাসপোর্ট' },
]

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState('en')
  const isBangla = language === 'bn'

  return (
    <div className={`${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} min-h-screen transition-colors`}>
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((current) => !current)}
        language={language}
        onLanguageChange={setLanguage}
      />
      <main className="min-h-[calc(100vh-92px)]" aria-label={isBangla ? 'মূল বিষয়বস্তু' : 'Main content'}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner language={language} />
                <Explore language={language} />
              </>
            }
          />
          <Route path="/explore" element={<Navigate to="/" replace />} />
          {pages.map(({ path, en, bn }) => (
            <Route
              key={path}
              path={path}
              element={
                <h1 className="mx-auto max-w-7xl px-5 py-10 text-2xl font-bold tracking-tight text-emerald-900 dark:text-emerald-300 sm:px-8">
                  {isBangla ? bn : en}
                </h1>
              }
            />
          ))}
        </Routes>
      </main>
    </div>
  )
}

export default App
