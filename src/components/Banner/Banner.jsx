import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import background from '../../assets/dhaka-to-delta-background.png'

const categories = [
  { en: 'Divisions', bn: 'বিভাগসমূহ' },
  { en: 'Districts', bn: 'জেলাসমূহ' },
  { en: 'Upazilas', bn: 'উপজেলাসমূহ' },
  { en: 'Municipalities', bn: 'পৌরসভাসমূহ' },
  { en: 'Unions', bn: 'ইউনিয়নসমূহ' },
]

function Banner({ language }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const isBangla = language === 'bn'

  function handleSearch(event) {
    event.preventDefault()
    const search = query.trim()
    navigate(search ? `/explore?search=${encodeURIComponent(search)}` : '/explore')
  }

  return (
    <section
      className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-cover bg-[center_52%] sm:min-h-[620px] lg:min-h-[calc(100svh-92px)]"
      style={{ backgroundImage: `url(${background})` }}
      aria-labelledby="banner-title"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-emerald-950/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/25 via-transparent to-slate-950/10" />

      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="max-w-2xl text-white">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-50 shadow-sm backdrop-blur-sm sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-400" />
            {isBangla ? 'বাংলাদেশের প্রতিটি প্রান্ত' : 'Discover every corner of Bangladesh'}
          </p>

          <h1 id="banner-title" className="max-w-[680px] text-5xl leading-[0.98] font-extrabold tracking-[-0.045em] text-white sm:text-6xl md:text-7xl lg:text-[clamp(4rem,6.2vw,6rem)]">
            {isBangla ? (
              <>প্রতিটি স্থানের<br />আছে একটি <span className="text-amber-300">গল্প।</span></>
            ) : (
              <>Every place<br />has a <span className="text-amber-300">story.</span></>
            )}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-snug text-white/90 sm:mt-6 sm:text-xl md:text-2xl">
            {isBangla
              ? 'প্রাণবন্ত শহর থেকে শান্ত গ্রাম—আবিষ্কার করুন বাংলাদেশ।'
              : 'From vibrant cities to peaceful villages, discover Bangladesh.'}
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-7 flex w-full max-w-[590px] items-center gap-2 rounded-2xl border border-white/80 bg-white p-2 shadow-[0_18px_50px_rgba(0,0,0,0.24)] sm:mt-9 sm:rounded-[20px]"
          >
            <FiSearch aria-hidden="true" className="ml-2 shrink-0 text-2xl text-slate-400 sm:ml-3" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder={isBangla ? 'বাংলাদেশের কোনো স্থান খুঁজুন…' : 'Search for a place in Bangladesh…'}
              aria-label={isBangla ? 'বাংলাদেশে স্থান খুঁজুন' : 'Search for a place in Bangladesh'}
              className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-500 sm:px-2 sm:text-base"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 sm:px-6 sm:text-base"
            >
              {isBangla ? 'খুঁজুন' : 'Search'}
            </button>
          </form>

          <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold text-white/95 sm:mt-6 sm:gap-x-4 sm:text-sm">
            {categories.map((category, index) => (
              <li key={category.en} className="flex items-center gap-3 sm:gap-4">
                <Link
                  to={`/explore?category=${category.en.toLowerCase()}`}
                  className="transition hover:text-amber-300"
                >
                  {isBangla ? category.bn : category.en}
                </Link>
                {index < categories.length - 1 && <span aria-hidden="true" className="size-1.5 rounded-full bg-red-500" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Banner
