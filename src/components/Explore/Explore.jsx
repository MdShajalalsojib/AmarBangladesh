import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  FiArrowRight,
  FiBookmark,
  FiChevronRight,
  FiGrid,
  FiHeart,
  FiList,
  FiMap,
  FiMapPin,
  FiSearch,
  FiSliders,
} from 'react-icons/fi'
import exploreBanner from '../../assets/dhaka-to-delta-background.png'

const divisions = [
  { en: 'Dhaka', bn: 'ঢাকা', districts: 13, upazilas: 93, region: 'Lalbagh Fort • Sonargaon • Panam City', tag: 'Capital & Heritage', tone: 'copper', position: '42% 55%' },
  { en: 'Chattogram', bn: 'চট্টগ্রাম', districts: 11, upazilas: 103, region: "Cox's Bazar • Sitak • St. Martin's", tag: 'Hills & Coastal', tone: 'blue', position: '72% 48%' },
  { en: 'Sylhet', bn: 'সিলেট', districts: 4, upazilas: 41, region: 'Ratargul • Tanguar Haor • Sreemangal', tag: 'Tea Estates & Haors', tone: 'green', position: '58% 42%' },
  { en: 'Khulna', bn: 'খুলনা', districts: 10, upazilas: 59, region: 'Sundarbans • Sixty Dome Mosque', tag: 'Sundarbans & Teracotta', tone: 'forest', position: '24% 58%' },
  { en: 'Rajshahi', bn: 'রাজশাহী', districts: 8, upazilas: 67, region: 'Paharpur • Puthia • Silk City', tag: 'Ancient Civilizations', tone: 'rose', position: '18% 58%' },
  { en: 'Barishal', bn: 'বরিশাল', districts: 6, upazilas: 42, region: 'Floating Markets • Kuakata • Durga Sagar', tag: 'Riverine & Waterways', tone: 'sky', position: '50% 62%' },
  { en: 'Rangpur', bn: 'রংপুর', districts: 8, upazilas: 58, region: 'Tajhat Palace • Kantajew Temple', tag: 'Northern Heritage', tone: 'sand', position: '70% 46%' },
  { en: 'Mymensingh', bn: 'ময়মনসিংহ', districts: 4, upazilas: 35, region: 'Brahmaputra • Shashi Lodge • Madhutila', tag: 'Hills & Folk Culture', tone: 'mint', position: '62% 54%' },
]

const trends = [
  { name: 'Sajek Valley', location: 'Rangamati', views: '12.4k', tone: 'blue', position: '50% 52%' },
  { name: 'Ratargul Swamp', location: 'Sylhet', views: '9.8k', tone: 'forest', position: '38% 52%' },
  { name: 'Sundarbans Mangrove', location: 'Khulna', views: '8.6k', tone: 'green', position: '66% 52%' },
  { name: "St. Martin's Island", location: 'Chattogram', views: '7.9k', tone: 'sky', position: '55% 48%' },
]

const categories = ['All', 'Historical & Heritage', 'Tea Gardens', 'Hill Tracks & Forest', 'Coastal & Beaches', 'Rivers & Haors', 'Folk & Festivals']

function Explore({ language }) {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('search') || '')
  const [activeCategory, setActiveCategory] = useState('All')
  const [view, setView] = useState('grid')
  const [saved, setSaved] = useState([])
  const isBangla = language === 'bn'

  const visibleDivisions = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return divisions.filter((division) => {
      if (!needle) return true
      return `${division.en} ${division.bn} ${division.region} ${division.tag}`.toLowerCase().includes(needle)
    })
  }, [query])

  function toggleSaved(name) {
    setSaved((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])
  }

  return (
    <div className="bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <FiMapPin aria-hidden="true" className="text-emerald-700" />
          <Link to="/" className="hover:text-emerald-700">Home</Link>
          <FiChevronRight aria-hidden="true" className="text-slate-400" />
          <span className="font-semibold text-slate-700 dark:text-slate-200">Explore</span>
        </nav>

        <section className="mt-3 overflow-hidden rounded-xl border border-white/70 bg-emerald-950 shadow-sm">
          <div className="relative min-h-[178px] overflow-hidden sm:min-h-[210px]">
            <div
              className="absolute inset-0 bg-cover bg-[center_56%]"
              style={{ backgroundImage: `url(${exploreBanner})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/72 to-emerald-950/18" />
            <div className="relative flex min-h-[178px] flex-col justify-center px-6 py-8 sm:min-h-[210px] sm:px-10">
              <p className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold text-emerald-50 backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-amber-300" />
                Discover Bangladesh • 2027 Updated Guide
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Explore Bangladesh</h1>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
                Journey through 8 divisions, 64 districts, and 4,578 unions. Uncover heritage, nature, and your local roots.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-semibold sm:text-xs">
                {[
                  ['8 Divisions', 'map'],
                  ['64 Districts', 'pin'],
                  ['493 Unions', 'grid'],
                  ['4,578+ Locations', 'users'],
                  ['1,200+ Landmarks', 'star'],
                ].map(([label]) => (
                  <span key={label} className="rounded-md border border-white/10 bg-white/10 px-2.5 py-1.5 text-white/90 backdrop-blur-sm">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <div className="flex min-w-0 flex-1 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-950">
              <FiSearch aria-hidden="true" className="shrink-0 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search divisions, districts, landmarks, traditions, or villages..."
                className="w-full bg-transparent px-2 py-2.5 text-xs outline-none placeholder:text-slate-400"
                aria-label="Search Bangladesh"
              />
            </div>
            <button type="button" className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-emerald-700 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300">
              <FiSliders aria-hidden="true" />
              Filters
            </button>
          </div>
          <div className="mt-2 flex gap-2 overflow-x-auto pb-0.5">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold transition ${
                  activeCategory === category
                    ? 'bg-emerald-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Browse by Division <span className="text-emerald-800">(বিভাগ)</span>
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                Click any division to drill down into districts, upazilas, and local highlights
              </p>
            </div>
            <div className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 text-slate-500 sm:flex dark:border-slate-700 dark:bg-slate-900">
              <button type="button" onClick={() => setView('grid')} className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] font-semibold ${view === 'grid' ? 'bg-white text-emerald-800 shadow-sm dark:bg-slate-800' : ''}`}>
                <FiGrid /> Grid View
              </button>
              <button type="button" onClick={() => setView('map')} className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] font-semibold ${view === 'map' ? 'bg-white text-emerald-800 shadow-sm dark:bg-slate-800' : ''}`}>
                <FiMap /> Interactive Map
              </button>
              <button type="button" onClick={() => setView('list')} className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] font-semibold ${view === 'list' ? 'bg-white text-emerald-800 shadow-sm dark:bg-slate-800' : ''}`}>
                <FiList /> List View
              </button>
            </div>
          </div>

          {view === 'grid' ? (
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {visibleDivisions.map((division) => (
                <article key={division.en} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  <div className={`division-image tone-${division.tone}`} style={{ backgroundPosition: division.position }}>
                    <span className="absolute left-2.5 top-2.5 rounded-md bg-white/90 px-2 py-1 text-[9px] font-bold text-slate-700 shadow-sm backdrop-blur-sm">
                      {division.tag}
                    </span>
                  </div>
                  <div className="p-3">
                    <div className="flex items-start justify-between">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {isBangla ? division.bn : division.en} <span className="text-[11px] text-slate-500">({division.bn})</span>
                      </h3>
                      <button type="button" onClick={() => toggleSaved(division.en)} aria-label={`Save ${division.en}`} className="text-slate-400 transition hover:text-emerald-700">
                        {saved.includes(division.en) ? <FiHeart className="fill-red-500 text-red-500" /> : <FiHeart />}
                      </button>
                    </div>
                    <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                      {division.districts} Districts • {division.upazilas} Upazilas
                    </p>
                    <div className="mt-2.5 flex items-end justify-between gap-2">
                      <p className="min-w-0 truncate text-[9px] text-slate-500">{division.region}</p>
                      <button type="button" className="flex shrink-0 items-center gap-1 rounded-md bg-emerald-800 px-2.5 py-1.5 text-[9px] font-bold text-white transition hover:bg-emerald-700">
                        Explore Districts <FiArrowRight />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              {view === 'map' ? 'Interactive map view' : 'List view'}
            </div>
          )}
        </section>

        <section className="mt-7 pb-12">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Trending Explorations</h2>
            <button type="button" className="flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-600">
              View All <FiArrowRight />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trends.map((item) => (
              <article key={item.name} className="flex overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className={`trend-image tone-${item.tone}`} style={{ backgroundPosition: item.position }} />
                <div className="min-w-0 flex-1 p-3">
                  <h3 className="truncate text-xs font-bold">{item.name}</h3>
                  <p className="mt-1 text-[10px] text-slate-500">{item.location} • {item.views} views</p>
                  <button type="button" className="mt-2 text-[10px] font-bold text-emerald-800">Explore →</button>
                </div>
                <button type="button" aria-label={`Save ${item.name}`} className="mr-2 mt-2 self-start text-slate-400">
                  <FiBookmark />
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Explore
