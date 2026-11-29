import { useEffect, useState } from 'react'

import { Link } from 'react-router-dom'

import { services } from '../data/services'



const homeSlides = [

  { image: '/services/home-nursing.jpg', alt: 'Indian nurse checking an older patient at home', label: 'Nursing at home' },

  { image: '/services/slide-nursing.webp', alt: 'Indian nurse supporting an older adult', label: 'Elder care' },

  { image: '/services/slide-physio.png', alt: 'Doctor caring for an older Indian woman during a home visit', label: 'Doctor home visit' },

  { image: '/services/slide-doctor.jpg', alt: 'Home healthcare professional providing care in an Indian home', label: 'Care at home' },

]

const benefits = [

  ['01', 'Skilled, attentive care', 'Experienced nursing professionals who bring thoughtful clinical support into your home.'],

  ['02', 'Care shaped around you', 'A plan built around your family’s needs, routines, comfort, and recovery goals.'],

  ['03', 'Peace of mind for family', 'Clear communication and dependable support help your loved ones feel cared for.'],

]



export default function Index() {

  const [activeSlide, setActiveSlide] = useState(0)

  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {

    if (isPaused) return undefined

    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % homeSlides.length), 5000)

    return () => window.clearInterval(timer)

  }, [isPaused])

  const changeSlide = (index) => setActiveSlide(index)

  return <>

    <section className="relative isolate overflow-hidden bg-[#04142d] text-white">

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_0%,rgba(7,86,165,.45),transparent_48%),linear-gradient(115deg,#04142d_0%,#06264c_62%,#0756a5_100%)]" />

      <div className="absolute -right-32 -top-36 -z-10 h-[34rem] w-[34rem] rounded-lg border border-white/10" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-24">

        <div className="relative z-10">

          <span className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur"><span className="h-2 w-2 animate-pulse rounded-lg bg-green-400" />Chennai’s home healthcare team · available 24/7</span>

          <h1 className="mt-7 max-w-2xl font-serif text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Better care begins <span className="text-cyan-300">at home.</span></h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100/80">Doctor visits, skilled nursing, and everyday support, thoughtfully brought to the people you love.</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            <Link to="/appointment" className="rounded-lg bg-green-400 px-7 py-4 text-center font-bold text-[#062846] shadow-lg shadow-green-950/20 transition hover:-translate-y-0.5 hover:bg-green-300">Plan care at home</Link>

            <a href="/services" className="rounded-lg border border-white/25 bg-white/5 px-7 py-4 text-center font-bold text-white transition hover:border-white/60 hover:bg-white/10">Explore services</a>

          </div>

          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-blue-100/80"><span><span className="mr-2 text-green-300">✓</span>Doctor visits</span><span><span className="mr-2 text-green-300">✓</span>Skilled nursing</span><span><span className="mr-2 text-green-300">✓</span>Care at home</span></div>

        </div>

        <div className="relative mx-auto w-full max-w-xl lg:pl-5">

          <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-cyan-200/20 bg-cyan-200/5" />

          <div className="relative overflow-hidden rounded-[1.7rem] shadow-2xl shadow-black/40" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocus={() => setIsPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false) }}>

            {homeSlides.map((item, index) => <img key={item.image} src={item.image} alt={item.alt} aria-hidden={activeSlide !== index} className={`hero-slide absolute inset-0 h-full w-full object-cover sm:h-[485px] ${activeSlide === index ? 'hero-slide-active' : ''}`} />)}

            <div className="relative h-[390px] sm:h-[485px]" />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04142d]/65 via-transparent to-[#04142d]/5" />

            <img src="/tchc-mark.png" alt="The Complete Health Care" className="absolute right-5 top-5 h-16 w-16 rounded-lg bg-white p-2 shadow-xl" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-200">The Complete Health Care</p><p className="mt-1 text-xl font-semibold text-white">{homeSlides[activeSlide].label}</p></div><div className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-right backdrop-blur"><p className="text-xl font-bold text-white">24/7</p><p className="text-[10px] uppercase tracking-wider text-blue-100">Doorstep care</p></div></div>

          </div>

          <div className="relative mt-4 flex items-center justify-center gap-3" aria-label="Homepage image slideshow controls">

            <button type="button" aria-label="Previous photo" onClick={() => changeSlide((activeSlide - 1 + homeSlides.length) % homeSlides.length)} className="carousel-arrow"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>

            <div role="group" aria-label="Choose a care photo" className="flex gap-2">{homeSlides.map((item, index) => <button key={item.label} type="button" aria-label={`Show ${item.label} photo`} aria-pressed={activeSlide === index} onClick={() => changeSlide(index)} className={`carousel-dot ${activeSlide === index ? 'carousel-dot-active' : ''}`} />)}</div>

            <button type="button" aria-label="Next photo" onClick={() => changeSlide((activeSlide + 1) % homeSlides.length)} className="carousel-arrow"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>

          </div>

          <div className="absolute -bottom-6 -left-3 rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-xl sm:-left-8 sm:px-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Serving families across</p><p className="mt-1 font-bold text-[#0756a5]">Chennai, Tamil Nadu</p></div>

        </div>

      </div>

    </section>



    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">

      <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Why families choose TCHC</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Reliable care, delivered with kindness</h2><p className="mt-4 leading-7 text-slate-600">Getting support should feel reassuring. Our team makes professional home care personal, clear, and easy to arrange.</p></div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">{benefits.map(([number, title, detail]) => <article key={number} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-800">{number}</span><h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3><p className="mt-2 leading-7 text-slate-600">{detail}</p></article>)}</div>

    </section>



    <section className="bg-slate-50 py-16 sm:py-20">

      <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Our services</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Support for every stage of care</h2></div><Link to="/services" className="font-bold text-blue-800 hover:text-blue-950">Explore all services</Link></div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.slice(0, 9).map(([name, path, image, summary]) => <Link to={path} key={path} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-lg"><div className="relative flex h-64 items-center justify-center overflow-hidden bg-slate-100"><img src={image} alt={`${name} in-home care`} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/services/patient-home-care.webp' }} style={{ objectPosition: name === 'Injection & Infusion' ? '50% 26%' : name === 'Dressing Care' ? '50% 18%' : 'center' }} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"/><img src="/tchc-mark.png" alt="" className="absolute right-3 top-3 h-10 w-10 rounded-lg bg-white p-1 shadow"/></div><div className="p-4"><span className="block font-bold text-slate-900">{name}</span><span className="mt-1 block text-sm text-slate-500">{summary}</span><span className="mt-3 block text-sm font-bold text-[#0756a5]">Learn more</span></div></Link>)}</div>

      </div>

    </section>



    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-20">

      <div className="rounded-3xl bg-blue-50 p-8 sm:p-10"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">A familiar place to heal</p><h2 className="mt-4 text-3xl font-bold leading-tight text-slate-950">Professional support. The comfort of home.</h2><p className="mt-4 leading-7 text-slate-600">Whether your family needs ongoing nursing, help after a hospital stay, or support with daily routines, we’ll listen first and help you find a suitable care plan.</p><Link to="/about" className="mt-6 inline-flex rounded-lg bg-blue-800 px-6 py-3 font-bold text-white hover:bg-blue-900">Get to know our team</Link></div>

      <div><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Simple to get started</p><h2 className="mt-3 text-3xl font-bold text-slate-950">A clear path to care</h2><div className="mt-7 space-y-6">{[['1', 'Tell us what you need', 'Share a little about the care and support your family is looking for.'], ['2', 'Speak with our team', 'We’ll understand your situation and answer your questions.'], ['3', 'Plan your care at home', 'Together, we’ll arrange the next steps around your family.']].map(([n, title, desc]) => <div key={n} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 font-bold text-white">{n}</span><div><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{desc}</p></div></div>)}</div></div>

    </section>

  </>

}
