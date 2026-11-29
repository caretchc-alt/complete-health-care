import { additionalCare } from './additionalCare'

const existingServices = [
  ['Injection & Infusion', '/injectionAndInfusionServicesInAnnaNagar', '/services/injection-infusion.jpg', 'Clinical nursing support at home'],
  ['Dressing Care', '/dressingCareServicesInAnnaNagar', '/services/dressing-care.webp', 'Careful wound care for recovery'],
  ['Home Nursing', '/homeNursingServicesInAnnaNagar', '/services/home-nursing.jpg', 'Skilled nursing for everyday needs'],
  ['Elder Care', '/elderCareServicesInAnnaNagar', '/services/elder-care.webp', 'Thoughtful support for older adults'],
  ['Patient Home Care', '/patientHomeCareServicesInAnnaNagar', '/services/patient-home-care.webp', 'Personal care shaped around each patient'],
  ['Tracheostomy Care', '/tracheostomyNursingCareServicesInAnnaNagar', '/services/tracheostomy-care.webp', 'Specialist airway care with family guidance'],
  ['Ryles Tube Feeding', '/rylesTubeFeedingServicesInAnnaNagar', '/services/ryles-tube-feeding.png', 'Safe feeding support in familiar surroundings'],
  ['Bedridden Patient Care', '/bedriddenPatientServicesInAnnaNagar', '/services/bedridden-patient-care.webp', 'Comfort and assistance at the bedside'],
  ['Physiotherapy', '/physiotherapyServicesInAnnaNagar', '/services/physiotherapy.png', 'Guided movement for strength and mobility'],
  ['Elder Home Care', '/elderHomeCareServicesInAnnaNagar', '/services/elder-home-care.webp', 'Daily living help and companionship'],
  ['Hospital Visit Assistant', '/hospitalVisitAssistantServicesInAnnaNagar', '/services/hospital-visit-assistant.webp', 'A reassuring companion for appointments'],
]

export const services = [...existingServices, ...additionalCare.map(({ name, slug, image, description }) => [name, `/care/${slug}`, image, description])]
