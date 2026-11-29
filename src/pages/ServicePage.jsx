import { additionalCare } from '../data/additionalCare'
﻿import { Link } from 'react-router-dom'

const serviceDetails = {
  injection: {
    title: 'Injection & Infusion Services',
    variant: 'cinematic',
    category: 'Clinical nursing',
    features: ['Nurse-led administration', 'Hygiene and comfort', 'Observation during care'],
    description: 'Professional injection and infusion support at home, delivered by trained nursing staff with attention to hygiene, comfort, and your care plan.',
    image: '/services/injection-infusion.jpg',
    alt: 'Indian community health worker giving an injection during a home visit',
  },
  dressing: {
    title: 'Dressing Care Services',
    variant: 'editorial',
    category: 'Recovery support',
    features: ['Wound cleaning', 'Dressing changes', 'Healing progress checks'],
    description: 'Careful wound cleaning, dressing changes, and follow-up support to help make recovery at home safer and more comfortable.',
    image: '/services/dressing-care.webp',
    alt: 'Nurse assisting a patient with wound dressing at home',
  },
  nursing: {
    title: 'Home Nursing Services',
    variant: 'portrait',
    category: 'Nursing at home',
    features: ['Daily nursing routines', 'Post-hospital support', 'Family care guidance'],
    description: 'Skilled nursing at home for ongoing health needs, recovery, and support with care routines, planned around each patient and family.',
    image: '/services/home-nursing.jpg',
    alt: 'Indian home nurse checking an elderly woman’s blood pressure',
  },
  elder: {
    title: 'Elder Care Services',
    variant: 'cinematic',
    category: 'Support for older adults',
    features: ['Mobility assistance', 'Daily personal care', 'Companionship'],
    description: 'Warm, respectful assistance with daily routines, mobility, medication reminders, and companionship for older adults at home.',
    image: '/services/elder-care.webp',
    alt: 'Nurse checking a senior’s blood pressure in a Chennai home',
  },
  patient: {
    title: 'Patient Home Care Services',
    variant: 'portrait',
    category: 'Personalised patient care',
    features: ['Daily living assistance', 'Care routine support', 'Family updates'],
    description: 'Personalised support for patients who need help at home, combining attentive caregiving with nursing support suited to their needs.',
    image: '/services/patient-home-care.webp',
    alt: 'Indian home care professional helping a patient with daily care',
  },
  tracheostomy: {
    title: 'Tracheostomy Nursing Care',
    variant: 'editorial',
    category: 'Specialist nursing',
    features: ['Stoma hygiene', 'Airway care support', 'Observation and guidance'],
    description: 'Specialist home nursing support for tracheostomy care, including hygiene, observation, and family guidance as part of an individual care plan.',
    image: '/services/tracheostomy-care.webp',
    alt: 'Nurse in a sari providing home healthcare to a senior',
  },
  ryles: {
    title: 'Ryles Tube Feeding Services',
    variant: 'cinematic',
    category: 'Specialist nursing',
    features: ['Feeding routine assistance', 'Safe positioning', 'Clean handling'],
    description: 'At-home nursing assistance with Ryles tube feeding, safe positioning, hygiene, and monitoring in line with the patient’s care instructions.',
    image: '/services/ryles-tube-feeding.png',
    alt: 'Indian home nurse providing bedside care to an older patient',
  },
  bedridden: {
    title: 'Bedridden Patient Care',
    variant: 'portrait',
    category: 'Bedside support',
    features: ['Comfort and positioning', 'Personal care', 'Support for family caregivers'],
    description: 'Dependable bedside support for people with limited mobility, including daily care, comfort, positioning, and assistance for family caregivers.',
    image: '/services/bedridden-patient-care.webp',
    alt: 'Caregiver helping an older man with care at home',
  },
  physio: {
    title: 'Physiotherapy Services',
    variant: 'editorial',
    category: 'Movement and recovery',
    features: ['Guided exercises', 'Mobility and balance', 'Recovery at home'],
    description: 'Convenient physiotherapy at home to support mobility, strength, and recovery through exercises guided by a care professional.',
    image: '/services/physiotherapy.png',
    alt: 'Physiotherapist guiding an elderly Indian woman through home exercises',
  },
  elderHome: {
    title: 'Elder Home Care Services',
    variant: 'cinematic',
    category: 'Everyday assistance',
    features: ['Daily routine support', 'Companionship', 'Help around the home'],
    description: 'Personal assistance and companionship for older adults who want to continue living safely and comfortably in familiar surroundings.',
    image: '/services/elder-home-care.webp',
    alt: 'Home attendant supporting an older adult in Chennai',
  },
  hospital: {
    title: 'Hospital Visit Assistant Services',
    variant: 'editorial',
    category: 'Help beyond home',
    features: ['Visit coordination', 'Travel assistance', 'A reassuring companion'],
    description: 'A supportive companion for hospital visits who can help with travel, navigation, and practical assistance during appointments.',
    image: '/services/hospital-visit-assistant.webp',
    alt: 'Doctor visiting an elderly patient at home in Chennai',
  },
}

export default function ServicePage({ service }) {
  const details = serviceDetails[service] ?? { ...additionalCare.find((item) => item.slug === service), variant: 'editorial' }
  const request = <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><Link to="/appointment" className="inline-flex items-center gap-3 rounded-lg bg-green-400 px-6 py-3.5 font-bold text-[#062846] transition hover:bg-green-300">Plan a visit</Link><a href="tel:+919176003303" className="font-semibold text-current underline decoration-current/40 underline-offset-4">+91 91760 03303</a><a href="tel:+919962203303" className="font-semibold text-current underline decoration-current/40 underline-offset-4">+91 99622 03303</a></div>
  const featureList = <ul className="mt-8 grid gap-4 border-t border-current/15 pt-6 sm:grid-cols-3">{details.features.map((feature, index) => <li key={feature} className="flex gap-3"><span className="font-serif text-sm text-green-600">0{index + 1}</span><span className="text-sm font-semibold leading-6">{feature}</span></li>)}</ul>

  if (details.variant === 'cinematic') return <>
    <section className="relative isolate min-h-[540px] overflow-hidden bg-[#04142d] text-white sm:min-h-[650px]"><img src={details.image} alt={details.alt} className="absolute inset-0 -z-10 h-full w-full object-cover"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04142d]/95 via-[#04142d]/60 to-[#04142d]/10"/><img src="/tchc-mark.png" alt="The Complete Health Care" className="absolute right-6 top-6 h-14 w-14 rounded-lg bg-white p-1.5 sm:right-10 sm:top-10"/><div className="mx-auto flex min-h-[540px] max-w-7xl items-end px-5 pb-14 pt-28 sm:min-h-[650px] sm:px-8 sm:pb-20"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.24em] text-green-300">{details.category} · Chennai</p><h1 className="mt-5 font-serif text-5xl font-medium leading-[1.04] sm:text-7xl">{details.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50/85">{details.description}</p>{request}</div></div></section>
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20"><div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#0756a5]">What care can include</p><h2 className="mt-3 max-w-xl font-serif text-4xl font-medium text-[#10243c]">Thoughtful support, delivered in familiar surroundings.</h2></div><Link to="/contact" className="font-semibold text-[#0756a5]">Ask us a question</Link></div><div className="pt-2 text-slate-800">{featureList}</div></section>
  </>

  if (details.variant === 'editorial') return <>
    <section className="bg-[#f5f3ec]"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_.85fr] lg:items-center lg:gap-20 lg:py-20"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0756a5]">{details.category} / TCHC</p><h1 className="mt-5 font-serif text-5xl font-medium leading-[1.04] text-[#10243c] sm:text-6xl">{details.title}</h1><p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{details.description}</p>{request}</div><div className="relative pb-6 pl-6"><div className="absolute bottom-0 left-0 right-10 top-10 bg-green-300"/><div className="relative isolate h-[330px] w-full overflow-hidden bg-slate-200 sm:h-[440px]"><img src={details.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"/><img src={details.image} alt={details.alt} className="relative z-10 h-full w-full object-contain"/><img src="/tchc-mark.png" alt="The Complete Health Care" className="absolute bottom-3 right-3 z-20 h-16 w-16 rounded-lg bg-white p-2 shadow-lg"/></div></div></div></section>
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[.7fr_1.3fr]"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#0756a5]">Included support</p><h2 className="mt-3 font-serif text-3xl font-medium text-[#10243c]">Care with a clear purpose.</h2></div><div>{featureList}<div className="mt-8 max-w-2xl border-l-2 border-green-400 pl-5 text-sm leading-7 text-slate-600">Your care team will discuss the right approach with you and coordinate support around the patient’s needs.</div></div></section>
  </>

  return <>
    <section className="bg-[#eaf2f8]"><div className="mx-auto grid max-w-7xl gap-0 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><div className="relative z-10 bg-white px-6 py-9 shadow-xl sm:px-10 sm:py-12 lg:-mr-16 lg:px-14 lg:py-16"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0756a5]">{details.category} · Home visits</p><h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#10243c] sm:text-6xl">{details.title}</h1><p className="mt-5 max-w-xl text-base leading-8 text-slate-600">{details.description}</p>{request}</div><div className="relative min-h-[360px] sm:min-h-[520px]"><img src={details.image} alt={details.alt} className="absolute inset-0 h-full w-full bg-slate-100 object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#04142d]/50 to-transparent"/><img src="/tchc-mark.png" alt="The Complete Health Care" className="absolute right-5 top-5 h-14 w-14 rounded-lg bg-white p-1.5 shadow-lg"/><span className="absolute bottom-5 left-5 font-serif text-2xl text-white sm:bottom-8 sm:left-8">Care, made personal.</span></div></div></section>
    <section className="bg-[#04142d] text-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[.7fr_1.3fr] md:items-center"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-green-300">Care details</p><h2 className="mt-3 font-serif text-3xl font-medium sm:text-4xl">Support that meets the moment.</h2></div><div className="text-blue-50">{featureList}</div></div></section>
  </>
}
