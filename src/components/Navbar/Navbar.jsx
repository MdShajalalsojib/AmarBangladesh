import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiChevronDown, FiMapPin, FiMenu, FiMoon, FiSearch, FiX } from 'react-icons/fi'
import logo from '../../assets/amar-bangladesh-logo.png'

const navItems = [
  { path: '/', en: 'Home', bn: 'হোম' },
  { path: '/explore', en: 'Explore', bn: 'অন্বেষণ' },
  { path: '/digital-atlas', en: 'Digital Atlas', bn: 'ডিজিটাল মানচিত্র' },
  { path: '/my-roots', en: 'My Roots', bn: 'আমার শিকড়' },
  { path: '/passport', en: 'Passport', bn: 'পাসপোর্ট' },
]

function Navbar({ darkMode, onToggleTheme, language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const isBangla = language === 'bn'
  const shellTone = darkMode
    ? 'border-slate-800 bg-slate-950 text-slate-100'
    : 'border-slate-200 bg-white text-slate-800'
  const navLinkClass = ({ isActive }) =>
    `group relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
        : 'text-slate-600 hover:bg-slate-100 hover:text-emerald-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-300'
    }`

  return (
    <header className={`relative z-20 border-b shadow-sm ${shellTone}`}>
      <div className="h-7 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-800 text-white">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <p className="truncate text-[11px] font-medium tracking-wide text-emerald-50 sm:text-xs">
            {isBangla
              ? 'বিভাগ থেকে গ্রাম—বাংলাদেশকে জানুন'
              : 'Explore Bangladesh, from divisions to villages'}
          </p>
          <div className="ml-3 flex shrink-0 items-center gap-2 text-[11px] font-semibold sm:gap-3">
            <button
              type="button"
              aria-pressed={isBangla}
              onClick={() => onLanguageChange('bn')}
              className={`rounded px-1.5 py-0.5 transition ${isBangla ? 'bg-white/20 text-white' : 'text-emerald-100 hover:text-white'}`}
            >
              বাংলা
            </button>
            <span className="text-emerald-300" aria-hidden="true">/</span>
            <button
              type="button"
              aria-pressed={!isBangla}
              onClick={() => onLanguageChange('en')}
              className={`rounded px-1.5 py-0.5 transition ${!isBangla ? 'bg-white/20 text-white' : 'text-emerald-100 hover:text-white'}`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[64px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-[68px] lg:px-8">
        <Link to="/" aria-label="AmarBangladesh home" className="shrink-0">
          <img
            className="block w-[clamp(128px,13vw,184px)] h-auto"
            src={logo}
            alt="AmarBangladesh"
          />
        </Link>

        <nav aria-label={isBangla ? 'প্রধান নেভিগেশন' : 'Primary navigation'} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item, index) => (
              <li key={item.path}>
                <NavLink to={item.path} end={index === 0} className={navLinkClass}>
                  {isBangla ? item.bn : item.en}
                  {item.en === 'Explore' && <FiChevronDown aria-hidden="true" className="text-xs opacity-60" />}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          <div className={`${searchOpen ? 'flex' : 'hidden'} items-center overflow-hidden rounded-full border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-900 sm:flex`}>
            <input
              type="search"
              aria-label={isBangla ? 'বাংলাদেশে খুঁজুন' : 'Search Bangladesh'}
              placeholder={isBangla ? 'খুঁজুন' : 'Search'}
              className="w-20 bg-transparent py-2 text-xs outline-none placeholder:text-slate-400 sm:w-24"
            />
            <FiSearch className="text-slate-500" aria-hidden="true" />
          </div>
          <button
            type="button"
            aria-label={darkMode ? 'Use light theme' : 'Use dark theme'}
            onClick={onToggleTheme}
            className="grid size-9 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <FiMoon aria-hidden="true" />
          </button>
          <Link
            to="/explore"
            className="hidden items-center gap-1.5 rounded-full bg-emerald-800 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:inline-flex"
          >
            <FiMapPin aria-hidden="true" />
            {isBangla ? 'আমার এলাকা' : 'Find My Area'}
          </Link>
          <button
            type="button"
            aria-label={isBangla ? 'খুঁজুন' : 'Search'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
            className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:hidden"
          >
            <FiSearch aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={menuOpen ? (isBangla ? 'মেনু বন্ধ করুন' : 'Close menu') : (isBangla ? 'মেনু খুলুন' : 'Open menu')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-9 place-items-center rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label={isBangla ? 'প্রধান নেভিগেশন' : 'Primary navigation'} className={`absolute inset-x-0 top-full border-t p-3 shadow-lg lg:hidden ${shellTone}`}>
          <ul className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navItems.map((item, index) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={index === 0}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
                >
                  {isBangla ? item.bn : item.en}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Navbar
