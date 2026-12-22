/**
 * Central configuration for RailEase company details & service portfolio.
 *
 * IMPORTANT GOVERNANCE RULES:
 * 1. Never mark a service as "Available" without explicit company approval.
 * 2. Setting `enabled: true` alone does NOT publish a service as live or bookable.
 *    Both `status: "AVAILABLE"` AND `companyApproved: true` are required.
 * 3. All UI labels and badges are strictly within the green, white, and neutral palette.
 */

export const COMPANY_INFO = {
  brandName: 'RailEase',
  legalName: 'JT RailEase Technologies Private Limited',
  tagline: 'One Platform. Multiple Railway Services.',
  website: 'www.railease.in',
  websiteUrl: 'https://www.railease.in',
  email: 'info@railease.in',
  phoneDisplay: '+91 95898 38705',
  phoneHref: '+919589838705',
  copyrightYear: 2026,
  statusDisclaimer:
    'Service descriptions, launch status, operating locations, and availability are subject to company confirmation before publication.',
};

/**
 * Editable status display dictionary.
 * Update label or tone here to reflect changes uniformly across the website.
 */
export const SERVICE_STATUS_CONFIG = {
  AVAILABLE: {
    label: 'Available',
    shortLabel: 'Available',
    description: 'Confirmed and approved for passenger requests.',
    badgeClass: 'bg-[#145A43] text-white border-[#145A43]',
    dotClass: 'bg-[#DCEBE1]',
  },
  PENDING_CONFIRMATION: {
    label: 'Pending company confirmation',
    shortLabel: 'Pending Confirmation',
    description:
      'Primary planned service. Launch readiness and operational status remain pending official company confirmation.',
    badgeClass: 'bg-[#DCEBE1] text-[#103D30] border-[#BDD6C6]',
    dotClass: 'bg-[#145A43]',
  },
  COMING_SOON: {
    label: 'Coming Soon',
    shortLabel: 'Coming Soon',
    description:
      'Part of the planned RailEase service portfolio. Booking is not open yet.',
    badgeClass: 'bg-[#F1F6F2] text-[#4E6055] border-[#DCEBE1]',
    dotClass: 'bg-[#8A9990]',
  },
};

/**
 * Single source of truth for all five RailEase services.
 * Icon names map to Lucide React components inside components/ServiceIcon.jsx.
 */
export const services = [
  {
    id: 'coolie-porter-booking',
    slug: 'coolie-porter-booking',
    title: 'Coolie / Porter Booking',
    shortLabel: 'Luggage Assistance',
    description: 'Luggage assistance for eligible railway journeys and station services.',
    longDescription:
      'RailEase is planning a streamlined luggage assistance experience designed to help passengers request support for eligible railway journeys and station services. Current operational availability remains unpublished pending official company confirmation and required approvals.',
    plannedHighlights: [
      'Simple service overview for eligible stations and journeys',
      'Clear request submission flow once officially approved',
      'Transparent updates via approved communication channels',
      'Dedicated passenger enquiry support through RailEase',
    ],
    icon: 'Luggage',
    featured: true,
    status: 'PENDING_CONFIRMATION',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Learn More',
  },
  {
    id: 'food-on-seat',
    slug: 'food-on-seat',
    title: 'Food on Seat',
    shortLabel: 'In-Journey Dining',
    description: 'Discover food options and request delivery to the passenger’s seat.',
    longDescription:
      'A planned convenience service enabling passengers to discover suitable food options and request delivery to their seat, subject to availability and future operational rollout.',
    plannedHighlights: [
      'Browse planned food options for eligible journeys',
      'Designed around clear passenger seat details',
      'Status updates through approved channels when launched',
      'Not currently open for ordering or live booking',
    ],
    icon: 'UtensilsCrossed',
    featured: false,
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Learn More',
  },
  {
    id: 'grocery-essentials',
    slug: 'grocery-essentials',
    title: 'Grocery & Essentials',
    shortLabel: 'Travel Necessities',
    description: 'Selected daily-use essentials for eligible railway journeys.',
    longDescription:
      'RailEase aims to simplify access to selected daily-use travel essentials for eligible railway journeys through one connected platform once operational readiness is confirmed.',
    plannedHighlights: [
      'Curated categories of everyday travel necessities',
      'Unified enquiry and future request experience',
      'Clear availability notices prior to launch',
      'Currently marked Coming Soon for informational preview',
    ],
    icon: 'ShoppingBag',
    featured: false,
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Learn More',
  },
  {
    id: 'parcel-pickup',
    slug: 'parcel-pickup',
    title: 'Parcel Pickup',
    shortLabel: 'Doorstep Collection',
    description: 'Request pickup of eligible parcels from supported locations.',
    longDescription:
      'A planned railway support service allowing customers to request pickup of eligible parcels from supported locations as part of the broader RailEase portfolio.',
    plannedHighlights: [
      'Structured pickup enquiry for eligible parcels',
      'Coverage limited to future supported locations',
      'Status communication via approved channels',
      'No live pickup booking active in this release',
    ],
    icon: 'PackagePlus',
    featured: false,
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Learn More',
  },
  {
    id: 'parcel-drop-delivery',
    slug: 'parcel-drop-delivery',
    title: 'Parcel Drop / Delivery',
    shortLabel: 'Destination Handover',
    description: 'Arrange delivery of eligible parcels to supported destinations.',
    longDescription:
      'Designed to complement Parcel Pickup, this planned service will help arrange delivery of eligible parcels to supported destinations once launch approvals are complete.',
    plannedHighlights: [
      'Streamlined destination delivery request planning',
      'Subject to supported routes and eligibility guidelines',
      'Clear handover updates through approved channels',
      'Currently in planning stage (Coming Soon)',
    ],
    icon: 'Truck',
    featured: false,
    status: 'COMING_SOON',
    companyApproved: false,
    enabled: false,
    ctaLabel: 'Learn More',
  },
];

/**
 * Safely resolves the visible status for any service.
 * Prevents accidentally marking a service "Available" without `companyApproved === true`.
 */
export function resolveServiceStatus(service) {
  if (!service) return SERVICE_STATUS_CONFIG.COMING_SOON;
  if (service.status === 'AVAILABLE' && service.companyApproved === true) {
    return SERVICE_STATUS_CONFIG.AVAILABLE;
  }
  if (service.status === 'PENDING_CONFIRMATION' || service.status === 'AVAILABLE') {
    return SERVICE_STATUS_CONFIG.PENDING_CONFIRMATION;
  }
  return SERVICE_STATUS_CONFIG.COMING_SOON;
}

/**
 * Explicitly determines whether a service can accept live bookings.
 * In this informational release, always false unless strictly approved AND enabled.
 */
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
