/**
 * Central configuration for RailEase company details & 6-service Coming Soon portfolio.
 *
 * GOVERNANCE RULES:
 * 1. All 6 services display "Coming Soon" until explicitly approved AND launched.
 * 2. Setting `enabled: true` alone does NOT make a service live or bookable.
 *    Both `status: "AVAILABLE"` AND `companyApproved: true` are required.
 * 3. No active booking, ordering, menus, rates, prescriptions, medical details,
 *    PNR lookup, or live tracking in this pre-launch release.
 */

export const COMPANY_INFO = {
  brandName: 'RailEase',
  legalName: 'JT RailEase Technologies Private Limited',
  tagline: 'One Platform. Multiple Railway Services.',
  heroHeadline: 'Aapka Safar, Ab Aur Aasaan.',
  hindiTagline: 'आपका सफर, अब और आसान।',
  trustLine: 'Safar aapka, sahulat hamari.',
  website: 'www.railease.in',
  websiteUrl: 'https://www.railease.in',
  email: 'info@railease.in',
  phoneDisplay: '+91 95898 38705',
  phoneHref: '+919589838705',
  copyrightYear: 2026,
  preLaunchDisclaimer:
    'RailEase services are under development and will be introduced in phases, subject to applicable permissions and operational readiness.',
  enquirySuccessMessage:
    'Thank you for contacting RailEase. Your enquiry has been received. This is not a service booking or confirmation.',
};

export const SERVICE_STATUS_CONFIG = {
  AVAILABLE: {
    label: 'Available',
    shortLabel: 'Available',
    description: 'Confirmed and approved for passenger requests.',
    badgeClass: 'bg-[#0E5A1E] text-white border-[#0E5A1E]',
    dotClass: 'bg-white',
  },
  COMING_SOON: {
    label: 'Coming Soon',
    shortLabel: 'Coming Soon',
    description:
      'This service is currently under development and not open for booking yet. Launch timelines will be announced after company approval and operational readiness.',
    badgeClass: 'bg-[#FEE2E2] text-[#991B1B] border-[#FEE2E2]',
    dotClass: 'bg-[#C81E1E]',
  },
};

export const services = [
  {
    id: 'coolie-porter-booking',
    slug: 'coolie-porter-booking',
    title: 'Coolie / Porter Booking',
    shortLabel: 'Luggage Assistance',
    hindiLabel: 'कुली / पोर्टर सहायता',
    description:
      'Planned luggage assistance and convenience for railway passengers.',
    longDescription:
      'RailEase is planning a simple, respectful luggage assistance concept designed to support everyday passengers and families during railway journeys. This service is currently Coming Soon—no booking, porter list, active rates, or station availability are published yet.',
    plannedHighlights: [
      'Planned convenience concept for station luggage assistance',
      'Designed to stay simple for families and senior citizens',
      'No active booking, porter directory, or live rates in this release',
      'Launch details will be shared only after official approval',
    ],
    icon: 'Luggage',
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Details',
  },
  {
    id: 'food-on-seat',
    slug: 'food-on-seat',
    title: 'Food on Seat',
    shortLabel: 'In-Coach Delivery',
    hindiLabel: 'सीट पर भोजन',
    description:
      'Planned fresh food delivery concept for railway passengers.',
    longDescription:
      'RailEase envisions a convenient way for passengers to discover fresh meal options for their railway journeys in future phases. This service is currently Coming Soon—there is no live menu, cart, checkout, or delivery promise in this release.',
    plannedHighlights: [
      'Planned meal convenience concept tailored for train travel',
      'Clear information without misleading ordering buttons',
      'No live menu, pricing, shopping cart, or checkout yet',
      'Subject to operational readiness and applicable permissions',
    ],
    icon: 'UtensilsCrossed',
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Details',
  },
  {
    id: 'grocery-travel-essentials',
    slug: 'grocery-travel-essentials',
    title: 'Grocery & Travel Essentials',
    shortLabel: 'Journey Essentials',
    hindiLabel: 'ज़रूरी सामान',
    description:
      'Illustrative examples: water, snacks, fruit, milk and travel essentials.',
    longDescription:
      'A planned travel-essentials concept covering everyday items such as drinking water, snacks, fresh fruit, milk, and basic comfort items. This service is currently Coming Soon—no shopping or ordering functionality is active.',
    plannedHighlights: [
      'Illustrative examples: water, snacks, fruit, milk & travel items',
      'Built around practical comfort for long-distance families',
      'No shopping cart, pricing, or online ordering active yet',
      'Will be introduced in phases after company approval',
    ],
    icon: 'ShoppingBag',
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Details',
  },
  {
    id: 'wheelchair-assistance',
    slug: 'wheelchair-assistance',
    title: 'Wheelchair Assistance',
    shortLabel: 'Mobility Support',
    hindiLabel: 'व्हीलचेयर सहायता',
    description:
      'Planned assistance for senior citizens and passengers with reduced mobility.',
    longDescription:
      'RailEase aims to support a dignified, welcoming railway experience for senior citizens and passengers with reduced mobility. This service is currently Coming Soon—there is no reservation form or live availability calendar.',
    plannedHighlights: [
      'Focused on dignified support for seniors and mobility needs',
      'Welcoming, easy-to-read experience for accompanying family',
      'No reservation system or availability calendar active yet',
      'Introduced only after required permissions and readiness',
    ],
    icon: 'Accessibility',
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Details',
  },
  {
    id: 'medicine-request',
    slug: 'medicine-request',
    title: 'Medicine Request',
    shortLabel: 'Future Care Concept',
    hindiLabel: 'दवाई सहायता अवधारणा',
    description:
      'Exploring a future medicine-request concept for passenger convenience.',
    longDescription:
      'RailEase is evaluating a future passenger-care concept for medicine requests during railway travel. Please note that this website does NOT collect medicine names, prescriptions, or personal health details—this page is strictly informational.',
    plannedHighlights: [
      'Informational overview of a future passenger-care concept',
      'Strictly no collection of medicine names or prescriptions',
      'No personal health or medical information is requested',
      'Subject to full regulatory permissions and readiness',
    ],
    icon: 'HeartPulse',
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Details',
  },
  {
    id: 'parcel-pickup-and-drop',
    slug: 'parcel-pickup-and-drop',
    title: 'Parcel Pickup & Drop',
    shortLabel: 'Parcel Convenience',
    hindiLabel: 'पार्सल पिकअप व ड्रॉप',
    description:
      'Planned parcel convenience concept for future railway journeys.',
    longDescription:
      'A planned parcel pickup and drop convenience concept intended to simplify coordination in future phases. This service is currently Coming Soon—there is no parcel acceptance, booking, tracking, or delivery-time promise on this website.',
    plannedHighlights: [
      'Unified informational concept for future parcel pickup & drop',
      'No parcel acceptance, content listing, or live booking',
      'No tracking or guaranteed delivery timelines published yet',
      'Subject to operational readiness and company confirmation',
    ],
    icon: 'Package',
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Details',
  },
];

export function resolveServiceStatus(service) {
  if (!service) return SERVICE_STATUS_CONFIG.COMING_SOON;
  if (service.status === 'AVAILABLE' && service.companyApproved === true) {
    return SERVICE_STATUS_CONFIG.AVAILABLE;
  }
  return SERVICE_STATUS_CONFIG.COMING_SOON;
}

export function isServiceBookable(service) {
  return (
    Boolean(service) &&
    service.status === 'AVAILABLE' &&
    service.companyApproved === true &&
    service.enabled === true
  );
}

export function getServiceBySlug(slug) {
  return services.find((item) => item.slug === slug) ?? null;
}
