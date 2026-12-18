/**
 * Configurable Local Product Catalogue for Product Search & Availability Enquiry.
 * Each item has its own dedicated illustrative product image in public/images/products/
 * which can be replaced with actual product photos anytime.
 * Availability is never assumed online; customers are guided to enquire via WhatsApp or phone.
 */
export const PRODUCTS_CATALOGUE = [
  // Allopathic Medicines
  {
    id: 'med-tablets',
    name: 'Tablets (General & Prescription)',
    categoryId: 'allopathic-medicines',
    category: 'Allopathic Medicines',
    image: '/images/products/tablets.jpg',
    description:
      'Over-the-counter and prescription tablets. Prescription items are supplied strictly upon valid prescription verification.',
    keywords: ['tablet', 'tablets', 'medicine', 'allopathic', 'prescription', 'otc'],
  },
  {
    id: 'med-capsules',
    name: 'Capsules',
    categoryId: 'allopathic-medicines',
    category: 'Allopathic Medicines',
    image: '/images/products/capsules.jpg',
    description:
      'Standard oral capsules available across general wellness and prescribed therapeutic categories.',
    keywords: ['capsule', 'capsules', 'medicine', 'allopathic'],
  },
  {
    id: 'med-syrups',
    name: 'Oral Syrups & Suspensions',
    categoryId: 'allopathic-medicines',
    category: 'Allopathic Medicines',
    image: '/images/products/syrups.jpg',
    description:
      'Liquid syrups and oral suspensions for adults and children, dispensed in accordance with applicable requirements.',
    keywords: ['syrup', 'syrups', 'liquid', 'suspension', 'cough', 'tonic'],
  },
  {
    id: 'med-ointments',
    name: 'Topical Ointments & Gels',
    categoryId: 'allopathic-medicines',
    category: 'Allopathic Medicines',
    image: '/images/products/ointments.jpg',
    description:
      'External-use topical ointments, creams, and gels for general dermatological and pain-relief applications.',
    keywords: ['ointment', 'ointments', 'gel', 'cream', 'topical'],
  },
  {
    id: 'med-saline',
    name: 'Saline Solutions',
    categoryId: 'allopathic-medicines',
    category: 'Allopathic Medicines',
    image: '/images/products/saline.jpg',
    description:
      'Normal saline, IV fluid bottles, and nasal saline drops or sprays for medical and everyday hygiene needs.',
    keywords: ['saline', 'normal saline', 'ns', 'iv fluid', 'nasal saline', 'wash'],
  },
  {
    id: 'med-1mg-products',
    name: '1mg Healthcare & Wellness Products',
    categoryId: 'allopathic-medicines',
    category: 'Allopathic Medicines',
    image: '/images/products/1mg-wellness.jpg',
    description:
      'Range of 1mg healthcare, wellness, and over-the-counter daily care products available upon enquiry.',
    keywords: ['1mg', 'tata 1mg', 'wellness', 'otc', 'supplements', 'healthcare'],
  },

  // Medical Equipment
  {
    id: 'eq-bp-monitor',
    name: 'Digital Blood Pressure Monitor',
    categoryId: 'medical-equipment',
    category: 'Medical Equipment',
    image: '/images/products/bp-monitor.jpg',
    description:
      'Automatic upper-arm digital blood pressure monitor designed for convenient home monitoring.',
    keywords: ['bp', 'blood pressure', 'monitor', 'cuff', 'equipment'],
  },
  {
    id: 'eq-thermometer',
    name: 'Digital Thermometer',
    categoryId: 'medical-equipment',
    category: 'Medical Equipment',
    image: '/images/products/thermometer.jpg',
    description:
      'Fast-reading digital thermometer suitable for home family health monitoring.',
    keywords: ['thermometer', 'temperature', 'fever', 'digital'],
  },
  {
    id: 'eq-glucometer',
    name: 'Glucometer & Test Strips',
    categoryId: 'medical-equipment',
    category: 'Medical Equipment',
    image: '/images/products/glucometer.jpg',
    description:
      'Compact blood glucose monitoring meter and compatible lancets or test strips.',
    keywords: ['glucometer', 'sugar', 'glucose', 'strips', 'diabetes'],
  },
  {
    id: 'eq-nebulizer',
    name: 'Compressor Nebulizer',
    categoryId: 'medical-equipment',
    category: 'Medical Equipment',
    image: '/images/products/nebulizer.jpg',
    description:
      'Home respiratory nebulizer unit with adult and pediatric mask accessories.',
    keywords: ['nebulizer', 'respiratory', 'mask', 'inhalation', 'steam'],
  },
  {
    id: 'eq-accessories',
    name: 'Medical Accessories & Supports',
    categoryId: 'medical-equipment',
    category: 'Medical Equipment',
    image: '/images/products/medical-accessories.jpg',
    description:
      'Everyday medical accessories including masks, gloves, hot water bags, and orthopedic supports.',
    keywords: ['accessories', 'support', 'belt', 'gloves', 'mask', 'oximeter'],
  },

  // Skin Care Products
  {
    id: 'skin-moisturizer',
    name: 'Daily Moisturizers & Lotions',
    categoryId: 'skin-care',
    category: 'Skin Care Products',
    image: '/images/products/moisturizer.jpg',
    description:
      'Hydrating lotions and daily moisturizers suited for dry, normal, and sensitive skin types.',
    keywords: ['moisturizer', 'lotion', 'hydration', 'dry skin', 'skincare'],
  },
  {
    id: 'skin-creams',
    name: 'Skin Care Creams',
    categoryId: 'skin-care',
    category: 'Skin Care Products',
    image: '/images/products/skin-creams.jpg',
    description:
      'Gentle barrier and nourishing skin creams for everyday personal skincare routines.',
    keywords: ['cream', 'skin cream', 'nourishing', 'skincare'],
  },
  {
    id: 'skin-sunscreen',
    name: 'Broad-Spectrum Sunscreens',
    categoryId: 'skin-care',
    category: 'Skin Care Products',
    image: '/images/products/sunscreen.jpg',
    description:
      'Daily sun protection lotions and gels for outdoor UV protection.',
    keywords: ['sunscreen', 'spf', 'sunblock', 'uv', 'skincare'],
  },
  {
    id: 'skin-facewash',
    name: 'Gentle Face Washes & Cleansers',
    categoryId: 'skin-care',
    category: 'Skin Care Products',
    image: '/images/products/face-wash.jpg',
    description:
      'Soap-free and mild facial cleansers designed for everyday skin hygiene.',
    keywords: ['face wash', 'facewash', 'cleanser', 'skincare', 'wash'],
  },
  {
    id: 'skin-soaps',
    name: 'Bath & Medicated Soaps',
    categoryId: 'skin-care',
    category: 'Skin Care Products',
    image: '/images/products/soaps.jpg',
    description:
      'Daily bathing bars, moisturizing soaps, and medicated skin cleansing soaps for personal hygiene.',
    keywords: ['soap', 'soaps', 'bath soap', 'medicated soap', 'cleansing bar'],
  },
  {
    id: 'skin-toothpaste',
    name: 'Toothpaste & Oral Care',
    categoryId: 'skin-care',
    category: 'Skin Care Products',
    image: '/images/products/toothpaste.jpg',
    description:
      'Everyday, herbal, and sensitivity toothpastes along with basic oral hygiene essentials.',
    keywords: ['toothpaste', 'tooth paste', 'oral care', 'dental', 'paste', 'brush'],
  },

  // Baby Care Products
  {
    id: 'baby-lotion',
    name: 'Baby Lotions & Oils',
    categoryId: 'baby-care',
    category: 'Baby Care Products',
    image: '/images/products/baby-lotion.jpg',
    description:
      'Mild, gentle moisturizers and massage oils formulated for delicate baby skin.',
    keywords: ['baby lotion', 'baby oil', 'infant', 'baby care'],
  },
  {
    id: 'baby-soap-shampoo',
    name: 'Baby Soaps & Mild Shampoos',
    categoryId: 'baby-care',
    category: 'Baby Care Products',
    image: '/images/products/baby-soap-shampoo.jpg',
    description:
      'Tear-free baby shampoos and gentle cleansing bars for daily bath time.',
    keywords: ['baby soap', 'baby shampoo', 'bath', 'baby care'],
  },
  {
    id: 'baby-diapers-wipes',
    name: 'Baby Diapers & Gentle Wipes',
    categoryId: 'baby-care',
    category: 'Baby Care Products',
    image: '/images/products/baby-diapers-wipes.jpg',
    description:
      'Soft, breathable diapers across infant sizes along with alcohol-free baby wipes.',
    keywords: ['diaper', 'diapers', 'wipes', 'baby wipes', 'hygiene'],
  },
  {
    id: 'baby-hygiene',
    name: 'Baby Hygiene Essentials',
    categoryId: 'baby-care',
    category: 'Baby Care Products',
    image: '/images/products/baby-hygiene.jpg',
    description:
      'Everyday baby hygiene items including rash creams, baby powder alternatives, and cotton buds.',
    keywords: ['baby hygiene', 'rash cream', 'powder', 'baby care'],
  },

  // First Aid Products
  {
    id: 'fa-bandages-gauze',
    name: 'Bandages & Sterile Gauze',
    categoryId: 'first-aid',
    category: 'First Aid Products',
    image: '/images/products/bandages-gauze.jpg',
    description:
      'Adhesive bandages, crepe bandages, and sterile gauze pads for wound dressing and support.',
    keywords: ['bandage', 'bandages', 'gauze', 'dressing', 'crepe', 'first aid'],
  },
  {
    id: 'fa-cotton-tape',
    name: 'Absorbent Cotton & Medical Tape',
    categoryId: 'first-aid',
    category: 'First Aid Products',
    image: '/images/products/cotton-tape.jpg',
    description:
      'Hygienic absorbent cotton rolls and skin-friendly surgical or medical adhesive tape.',
    keywords: ['cotton', 'tape', 'medical tape', 'surgical tape', 'first aid'],
  },
  {
    id: 'fa-antiseptic',
    name: 'Antiseptic Solutions & Liquids',
    categoryId: 'first-aid',
    category: 'First Aid Products',
    image: '/images/products/antiseptic.jpg',
    description:
      'First aid antiseptic solutions, wipes, and cleansing liquids for minor cuts and scrapes.',
    keywords: ['antiseptic', 'disinfectant', 'liquid', 'savlon', 'dettol', 'first aid'],
  },
  {
    id: 'fa-kit',
    name: 'First Aid Essentials & Kits',
    categoryId: 'first-aid',
    category: 'First Aid Products',
    image: '/images/products/first-aid-kit.jpg',
    description:
      'Basic home, school, and travel first aid essentials assembled for everyday preparedness.',
    keywords: ['first aid', 'kit', 'emergency', 'wound care'],
  },
];
