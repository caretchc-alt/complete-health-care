import { Link } from 'react-router-dom'
import { services } from '../data/services'

export default function Services() {
  const [featured, ...rest] = services
  return <>
    <section className="overflow-hidden bg-[#04142d] text-white">
      <div className="mx-auto grid max-w-7xl lg:min-h-[470px] lg:grid-cols-[.85fr_1.15fr]">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:py-20"><p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">Care, brought to your door</p><h1 className="mt-5 max-w-xl font-serif text-5xl font-semibold leading-[1.06] sm:text-6xl">The right support changes everything.</h1><p className="mt-5 max-w-lg text-base leading-7 text-blue-100/75">From one-time doctor visits to ongoing nursing, find the kind of care that fits your family.</p><a href="tel:+919176003303" className="mt-7 w-fit border-b border-green-300 pb-2 font-semibold text-green-300">Talk with a care coordinator</a><a href="tel:+919962203303" className="mt-3 w-fit border-b border-green-300 pb-2 font-semibold text-green-300">Call +91 99622 03303</a></div>
        <div className="relative flex min-h-[300px] items-center justify-center bg-[#eaf2f8] p-5 lg:min-h-full"><img src={featured[2]} alt="Home care professional supporting a patient" className="absolute inset-0 h-full w-full object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#04142d]/55 via-[#04142d]/10 to-transparent"/><div className="absolute bottom-6 left-6 right-6 flex items-end justify-between sm:bottom-9 sm:left-9 sm:right-9"><span className="max-w-xs text-sm font-medium leading-6 text-white drop-shadow">Thoughtful, professional support for everyday needs and changing health.</span><span className="rounded-lg bg-white p-2"><img src="/tchc-mark.png" alt="TCHC" className="h-12 w-12"/></span></div></div>
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.65fr_1.35fr] lg:py-24">
      <div className="lg:sticky lg:top-32 lg:self-start"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0756a5]">Explore care</p><h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-slate-950">Services designed around real life.</h2><p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">Not sure where to start,  Tell us what’s happening and we’ll help you find a suitable next step.</p><Link to="/contact" className="mt-6 inline-flex items-center gap-3 rounded-lg bg-green-400 px-5 py-3 text-sm font-bold text-[#062846] transition hover:bg-green-300">Ask our team</Link></div>
      <div className="divide-y divide-slate-200 border-t border-slate-200">{rest.map(([name, path, image, summary], index) => <Link key={path} to={path} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-3 py-5 transition hover:bg-blue-50/70 sm:grid-cols-[4rem_5rem_1fr] sm:gap-5"><span className="font-serif text-2xl text-slate-300 group-hover:text-[#0756a5]">{String(index + 2).padStart(2, '0')}</span><img src={image} alt="" loading="lazy" className="hidden h-14 w-20 rounded-lg object-cover sm:block"/><span><span className="block text-lg font-semibold text-slate-900 group-hover:text-[#0756a5]">{name}</span><span className="mt-1 block text-sm text-slate-500">{summary}</span></span></Link>)}</div>
    </section>
  </>
}
