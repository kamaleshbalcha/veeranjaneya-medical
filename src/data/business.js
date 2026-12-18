/**
 * Centralized Business Configuration for Veeranjaneya Medical & Fancy.
 * Update contact details, opening hours, address, or configurable site URL here.
 */
export const BUSINESS_INFO = {
  name: 'Veeranjaneya Medical & Fancy',
  shortName: 'Veeranjaneya Medical',
  ownerName: 'G.V. Rajani',
  ownerDesignation: 'Owner – Veeranjaneya Medical & Fancy',
  experienceYears: 25,
  experienceBadge: '25+ Years of Experience',
  businessType: 'Medical and Fancy Store',
  address: {
    plusCode: 'G26V+M2W',
    street: 'Kurnool Road, Opposite Mourya Inn',
    city: 'Ongole',
    state: 'Andhra Pradesh',
    country: 'India',
    postalCode: '523001',
    full: 'G26V+M2W, Kurnool Road, Opposite Mourya Inn, Ongole, Andhra Pradesh, India – 523001',
    short: 'Kurnool Road, Opposite Mourya Inn, Ongole',
  },
  contact: {
    phoneDisplay: '+91 9848118105',
    phoneHref: 'tel:+919848118105',
    whatsappDisplay: '+91 9848118105',
    whatsappNumber: '919848118105',
    email: 'kamaleshbalcha@gmail.com',
    emailHref: 'mailto:kamaleshbalcha@gmail.com',
  },
  hours: {
    timezone: 'Asia/Kolkata',
    openHour: 9, // 9:00 AM
    openMinute: 0,
    closeHour: 23, // 11:00 PM
    closeMinute: 0,
    summary: '9:00 AM to 11:00 PM',
    shortSummary: '9:00 AM – 11:00 PM Daily',
    workingDays: 'Monday to Sunday',
    holidayNote: 'Opening hours may vary on public or local holidays. Please call ahead on holidays to confirm.',
    schedule: [
      { day: 'Monday', hours: '9:00 AM – 11:00 PM', dayIndex: 1 },
      { day: 'Tuesday', hours: '9:00 AM – 11:00 PM', dayIndex: 2 },
      { day: 'Wednesday', hours: '9:00 AM – 11:00 PM', dayIndex: 3 },
      { day: 'Thursday', hours: '9:00 AM – 11:00 PM', dayIndex: 4 },
      { day: 'Friday', hours: '9:00 AM – 11:00 PM', dayIndex: 5 },
      { day: 'Saturday', hours: '9:00 AM – 11:00 PM', dayIndex: 6 },
      { day: 'Sunday', hours: '9:00 AM – 11:00 PM', dayIndex: 0 },
    ],
  },
  maps: {
    query: 'Veeranjaneya Medical & Fancy, G26V+M2W, Kurnool Road, Opposite Mourya Inn, Ongole, Andhra Pradesh, India 523001',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.491928276881!2d80.03998837364257!3d15.511737554124105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4b01a879d4c5dd%3A0x17dc88f33ee4098d!2sVeeranjaneya%20Medical%20%26%20Fancy!5e0!3m2!1sen!2sin!4v1797553757985!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Veeranjaneya%20Medical%20%26%20Fancy%2C%20G26V%2BM2W%2C%20Kurnool%20Road%2C%20Ongole%2C%20Andhra%20Pradesh%20523001',
  },
  seo: {
    // Update siteUrl once a custom domain is connected
    siteUrl: '',
    title: 'Veeranjaneya Medical & Fancy | Medical Shop in Ongole',
    description:
      'Veeranjaneya Medical & Fancy is an established medical shop in Ongole with over 25 years of experience. Explore medicines, medical equipment, skincare, baby care and first aid products. Visit our store on Kurnool Road.',
  },
  whatsappMessages: {
    default:
      'Hello Veeranjaneya Medical & Fancy, I would like to enquire about a product available at your store.',
    headerEnquiry:
      'Hello Veeranjaneya Medical & Fancy, I would like to get in touch regarding a product enquiry.',
  },
  disclaimers: {
    medical:
      'The information provided on this website is for general informational purposes only. Product availability may vary. Please contact our store directly to confirm availability. Prescription medicines are supplied only in accordance with applicable laws and prescription requirements. Information on this website is not a substitute for professional medical advice, diagnosis or treatment.',
    privacy: [
      'This website is an informational website for Veeranjaneya Medical & Fancy and does not require customer registration or user accounts.',
      'Product and store enquiries are initiated directly by you through WhatsApp, phone call, or email.',
      'Information entered into the enquiry form is used solely to compose a pre-filled WhatsApp message on your device and is not stored by this website or transmitted to any website database.',
      'Third-party services such as WhatsApp and Google Maps may process information in accordance with their respective privacy policies.',
    ],
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Our Experience', href: '#experience', id: 'experience' },
  { label: 'Our Products', href: '#products', id: 'products' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact Us', href: '#contact', id: 'contact' },
];
