import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import About from './pages/About'
import Appointment from './pages/Appointment'
import BedriddenPatientServicesInAnnaNagar from './pages/BedriddenPatientServicesInAnnaNagar'
import Contact from './pages/Contact'
import DressingCareServicesInAnnaNagar from './pages/DressingCareServicesInAnnaNagar'
import ElderCareServicesInAnnaNagar from './pages/ElderCareServicesInAnnaNagar'
import ElderHomeCareServicesInAnnaNagar from './pages/ElderHomeCareServicesInAnnaNagar'
import Home from './pages/Home'
import HomeNursingServicesInAnnaNagar from './pages/HomeNursingServicesInAnnaNagar'
import HospitalVisitAssistantServicesInAnnaNagar from './pages/HospitalVisitAssistantServicesInAnnaNagar'
import Index from './pages/Index'
import InjectionAndInfusionServicesInAnnaNagar from './pages/InjectionAndInfusionServicesInAnnaNagar'
import PatientHomeCareServicesInAnnaNagar from './pages/PatientHomeCareServicesInAnnaNagar'
import PhysiotherapyServicesInAnnaNagar from './pages/PhysiotherapyServicesInAnnaNagar'
import RylesTubeFeedingServicesInAnnaNagar from './pages/RylesTubeFeedingServicesInAnnaNagar'
import Services from './pages/Services'
import Testimonial from './pages/Testimonial'
import TracheostomyNursingCareServicesInAnnaNagar from './pages/TracheostomyNursingCareServicesInAnnaNagar'
import ServicePage from './pages/ServicePage'

const navigation = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Testimonials', '/testimonial'], ['Contact', '/contact'],
]

const socialShares = [
  { name: 'Facebook', href: 'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.tchc.in', path: 'M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z' },
  { name: 'WhatsApp', href: 'https://wa.me/?text=https%3A%2F%2Fwww.tchc.in', path: 'M12 3a8.8 8.8 0 0 0-7.6 13.2L3.2 21l5-1.3A8.8 8.8 0 1 0 12 3Zm0 1.8a7 7 0 0 1 0 14 7 7 0 0 1-3.3-.8l-.4-.2-2.7.7.7-2.6-.2-.4A7 7 0 0 1 12 4.8Zm-3 3c-.2 0-.5.1-.7.4-.2.2-.8.8-.8 1.9s.8 2.1.9 2.2c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.4-.1 1.3-.6 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.5-.3l-1.6-.8c-.2-.1-.4-.1-.5.1-.2.3-.6.8-.8 1-.1.2-.3.2-.6.1-.3-.2-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.4.3-.4c.1-.2 0-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.7-.4H9Z' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.tchc.in', path: 'M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3V10Zm5 0h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20h-3V10Z' },
  { name: 'X', href: 'https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.tchc.in', path: 'M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.5 21H3.4l7.3-8.4L2.8 3h6.5l4.4 5.8L18.9 3Zm-1.1 16.2h1.7L8.3 4.7H6.5l11.3 14.5Z' },
]

function AdditionalCareRoute() {
  const { service } = useParams()
  return <ServicePage service={service} />
}

function SiteShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const mainRef = useRef(null)

  useEffect(() => {
    const sections = mainRef.current?.querySelectorAll('section')
    if (!sections?.length) return

    sections.forEach((section, index) => {
      section.classList.add('scroll-reveal')
      section.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 90}ms`)
    })

    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-white text-slate-700">
      <div className="bg-[#064b9b] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 text-xs sm:px-8 sm:text-sm">
          <span>Chennai’s First Admission at Home · 24/7 Doctor Visit & Skilled Nursing Services</span>
          {location.pathname !== '/' && <a className="font-semibold text-white hover:text-blue-100" href="tel:+919176003303">Call: +91 91760 03303 / +91 99622 03303</a>}
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)} aria-label="The Complete Health Care home">
            <img src="/tchc-mark.png" alt="" className="h-12 w-12 object-contain" />
            <img src="/tchc-wordmark.png" alt="The Complete Health Care" className="h-auto w-44 sm:w-56" />
          </Link>
          <button aria-label="Toggle navigation" aria-expanded={menuOpen} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
          <nav className={`${menuOpen ? 'absolute inset-x-0 top-full flex border-t border-slate-100 bg-white px-5 py-4 shadow-lg' : 'hidden'} flex-col gap-1 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
            {navigation.map(([label, path]) => <Link key={path} to={path} onClick={() => setMenuOpen(false)} className={`rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-blue-50 hover:text-blue-800 md:px-0 md:py-1 md:hover:bg-transparent ${location.pathname === path ? 'text-blue-800' : 'text-slate-600'}`}>{label}</Link>)}
            <Link to="/appointment" onClick={() => setMenuOpen(false)} className="mt-2 rounded-lg bg-[#0756a5] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#03437f] md:mt-0">Book a consultation</Link>
          </nav>
        </div>
      </header>

      <main ref={mainRef} key={location.pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/bedriddenPatientServicesInAnnaNagar" element={<BedriddenPatientServicesInAnnaNagar />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/care/:service" element={<AdditionalCareRoute />} />
          <Route path="/dressingCareServicesInAnnaNagar" element={<DressingCareServicesInAnnaNagar />} />
          <Route path="/elderCareServicesInAnnaNagar" element={<ElderCareServicesInAnnaNagar />} />
          <Route path="/elderHomeCareServicesInAnnaNagar" element={<ElderHomeCareServicesInAnnaNagar />} />
          <Route path="/home" element={<Home />} />
          <Route path="/homeNursingServicesInAnnaNagar" element={<HomeNursingServicesInAnnaNagar />} />
          <Route path="/hospitalVisitAssistantServicesInAnnaNagar" element={<HospitalVisitAssistantServicesInAnnaNagar />} />
          <Route path="/injectionAndInfusionServicesInAnnaNagar" element={<InjectionAndInfusionServicesInAnnaNagar />} />
          <Route path="/patientHomeCareServicesInAnnaNagar" element={<PatientHomeCareServicesInAnnaNagar />} />
          <Route path="/physiotherapyServicesInAnnaNagar" element={<PhysiotherapyServicesInAnnaNagar />} />
          <Route path="/rylesTubeFeedingServicesInAnnaNagar" element={<RylesTubeFeedingServicesInAnnaNagar />} />
          <Route path="/services" element={<Services />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/tracheostomyNursingCareServicesInAnnaNagar" element={<TracheostomyNursingCareServicesInAnnaNagar />} />
          <Route path="*" element={<Index />} />
        </Routes>
      </main>

      <footer className="relative overflow-hidden bg-[#04142d] text-slate-300">
        <div className="motion-sheen absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-green-500" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 pt-14 sm:px-8 md:grid-cols-[1.2fr_.8fr_1fr] md:gap-12">
          <div>
            <Link to="/" aria-label="The Complete Health Care home" className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg shadow-black/10">
              <img src="/tchc-mark.png" alt="" className="h-14 w-14 object-contain" />
              <span><img src="/tchc-wordmark.png" alt="The Complete Health Care" className="w-64"/><span className="mt-1 block text-[10px] font-bold uppercase tracking-[.2em] text-[#0756a5]">Chennai home healthcare</span></span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">24/7 doorstep doctor visits and skilled nursing services, delivered with care and respect across Chennai.</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[.16em] text-slate-500">Share TCHC</p>
            <div className="mt-3 flex gap-2">{socialShares.map(({ name, href, path }) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`Share The Complete Health Care on ${name}`} title={`Share on ${name}`} className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-[#0756a5]"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d={path}/></svg></a>)}</div>
          </div>
          <div className="md:pt-2"><p className="font-bold text-white">Explore</p><div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">{navigation.map(([label, path]) => <Link key={path} className="transition hover:text-cyan-300" to={path}>{label}</Link>)}<Link className="transition hover:text-cyan-300" to="/appointment">Book a visit</Link></div></div>
          <div className="md:pt-2"><p className="font-bold text-white">Talk with our care team</p>{location.pathname !== '/' && <><a className="mt-4 block text-lg font-bold text-white transition hover:text-cyan-300" href="tel:+919176003303">+91 91760 03303</a><a className="mt-1 block text-lg font-bold text-white transition hover:text-cyan-300" href="tel:+919962203303">+91 99622 03303</a></>}<a className="mt-2 block text-sm transition hover:text-cyan-300" href="mailto:care@tchc.in">care@tchc.in</a><a className="mt-2 block text-sm transition hover:text-cyan-300" href="https://www.tchc.in">www.tchc.in</a><p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">75/6B-1, First Floor, Mugalivakkam, Manapakkam Main Rd, Chennai, Tamil Nadu 600125</p></div>
        </div>
        <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} The Complete Health Care. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default function App() {
  return <BrowserRouter><SiteShell /></BrowserRouter>
}
