export interface RoomOption {
  id: string;
  name: string;
  occupancy: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface MealSlot {
  id: string;
  label: string;
  window: string;
  description: string;
  highlights: string[];
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  category: 'Living' | 'Wellness' | 'Safety';
}

export interface ReviewItem {
  id: string;
  author: string;
  role: 'Parent' | 'Student';
  timeframe: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BELLEVIE_INFO = {
  brandName: 'Belle Vie',
  fullName: 'Belle Vie PG',
  operatorName: 'D&G Associates',
  operatorSite: 'http://dgresidences.in/',
  operatorLabel: 'dgresidences.in',
  phoneDisplay: '090084 85999',
  phoneHref: 'tel:+919008485999',
  whatsappHref:
    'https://wa.me/919008485999?text=Hello%20Belle%20Vie%20PG%2C%20I%20would%20like%20to%20enquire%20about%20room%20availability%20near%20Christ%20Yeshwanthpur.',
  address:
    'Belle Vie Arcade, Besides Christ University, HMT Layout, Nagasandra Post, Bangalore 560073',
  shortAddress: 'Belle Vie Arcade, Besides Christ University, HMT Layout',
  plusCode: '2GM3+9H Bengaluru, Karnataka',
  hours: 'Open 24 hours',
  rating: '4.5',
  reviewCount: '177',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Belle+Vie+Boys+%26+Girls+PG+Nagasandra+Bengaluru+560073&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Belle+Vie+Boys+%26+Girls+PG+HMT+Layout+Nagasandra+Bengaluru+560073',
};

export const IN_ROOM_APPLIANCES = [
  'Air conditioning',
  'Personal mini-fridge',
  'Microwave oven',
  'Electric kettle',
  'Wall-mounted TV',
  'High-speed Wi-Fi',
  'Study desk & chair',
  'Daily housekeeping',
];

export const ROOM_OPTIONS: Record<'girls' | 'boys', RoomOption[]> = {
  girls: [
    {
      id: 'girls-single',
      name: 'Private Single Suite',
      occupancy: '1 resident',
      summary:
        'Quiet individual AC suite tailored for focused coursework, complete with an attached kitchenette nook and private storage.',
      highlights: [
        'Air-conditioned room',
        'Fridge, microwave, kettle & TV',
        '4 daily meals & laundry included',
      ],
      image: '/images/1share.png',
      imageAlt: 'Private single air-conditioned room with TV, microwave, kettle, and study desk at Belle Vie PG',
    },
    {
      id: 'girls-twin',
      name: 'Twin Sharing Residence',
      occupancy: '2 residents',
      summary:
        'Sunlit double-bed layout with separate wardrobes, dual oak study stations, and shared in-room convenience appliances.',
      highlights: [
        'Two full study desks & wardrobes',
        'Fridge, microwave, kettle & TV',
        'Daily room cleaning & high-speed Wi-Fi',
      ],
      image: '/images/2share.jpeg',
      imageAlt: 'Twin-sharing room at Belle Vie PG with fridge, microwave, kettle, and study desks',
    },
    {
      id: 'girls-triple',
      name: 'Triple Sharing Residence',
      occupancy: '3 residents',
      summary:
        'Spacious floor plan designed for college cohorts arriving together near Christ University Yeshwanthpur.',
      highlights: [
        'Dedicated bed & lockable storage each',
        'In-room appliances & climate control',
        'Access to gym, game zone & 4 meals',
      ],
      image: '/images/3share.jpeg',
      imageAlt: 'Triple-sharing room at Belle Vie PG with three beds, study desks, and storage cabinets',
    },
  ],
  boys: [
    {
      id: 'boys-single',
      name: 'Private Single Suite',
      occupancy: '1 resident',
      summary:
        'Independent air-conditioned space built for final-year students and young professionals seeking quiet hours.',
      highlights: [
        'Air-conditioned room',
        'Fridge, microwave, kettle & TV',
        '4 daily meals & laundry included',
      ],
      image: '/images/1share.png',
      imageAlt: 'Private single air-conditioned room in the Boys tower at Belle Vie PG',
    },
    {
      id: 'boys-twin',
      name: 'Twin Sharing Residence',
      occupancy: '2 residents',
      summary:
        'Balanced two-resident layout with ergonomic work desks, high-speed Wi-Fi, and 24-hour entry access.',
      highlights: [
        'Individual study desks & seating',
        'Fridge, microwave, kettle & TV',
        'Daily housekeeping & laundry service',
      ],
      image: '/images/2share.jpeg',
      imageAlt: 'Twin-sharing room in the Boys tower at Belle Vie PG',
    },
    {
      id: 'boys-triple',
      name: 'Triple Sharing Residence',
      occupancy: '3 residents',
      summary:
        'Well-ventilated shared room with comfortable bedding, dependable Wi-Fi, and full dining and gym privileges.',
      highlights: [
        'Spacious personal storage & study space',
        'In-room microwave, kettle & fridge',
        '24/7 security & common lounge access',
      ],
      image: '/images/3share.jpeg',
      imageAlt: 'Triple-sharing room in the Boys tower at Belle Vie PG',
    },
  ],
};

export const MEAL_SCHEDULE: MealSlot[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    window: 'Morning service',
    description:
      'Freshly prepared morning staples before early lectures at Christ University Yeshwanthpur, served hot in the common dining hall.',
    highlights: ['Rotating hot Indian breakfasts', 'Tea & coffee availability', 'Quick morning turnaround'],
  },
  {
    id: 'lunch',
    label: 'Lunch',
    window: 'Midday service',
    description:
      'Home-style afternoon meals focused on variety and nutrition for students returning between campus blocks.',
    highlights: ['Roti, rice & seasonal curries', 'Dal & fresh accompaniments', 'Hygienic self-serve dining'],
  },
  {
    id: 'snacks',
    label: 'Evening Snacks',
    window: 'After-class service',
    description:
      'A fourth daily meal slot highlighted by residents — bridging the gap after afternoon classes and gym sessions.',
    highlights: ['Warm evening bites', 'Tea & refreshment break', 'Served in the common dining zone'],
  },
  {
    id: 'dinner',
    label: 'Dinner',
    window: 'Night service',
    description:
      'Wholesome, comforting evening meals with changing daily variety so long-term stays feel genuinely like home.',
    highlights: ['Rotating weekly variety', 'Freshly cooked vegetarian & homestyle dishes', 'Late-study friendly hours'],
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'meals',
    title: 'Four Home-Style Meals Daily',
    description:
      'Breakfast, lunch, evening snacks, and dinner prepared with rotating variety to support busy college schedules.',
    category: 'Living',
  },
  {
    id: 'appliances',
    title: 'In-Room Kitchenette & TV',
    description:
      'Rooms include an electric kettle, microwave, mini-fridge, television, and air conditioning for day-to-day comfort.',
    category: 'Living',
  },
  {
    id: 'security',
    title: '24/7 Security & CCTV Coverage',
    description:
      'With Lady Security Guards and face recognition access controlled entrance.',
    category: 'Safety',
  },
  {
    id: 'gym',
    title: 'In-House Fitness Gym & Yoga Area',
    description:
      'Dedicated workout equipment and yoga area inside the residence so students can train without commuting to an outside gym.',
    category: 'Wellness',
  },
  {
    id: 'gaming',
    title: 'Indoor Gaming Zone & Library',
    description:
      'Common recreation, indoor games area, and quiet study library built to help residents unwind and focus after classes.',
    category: 'Wellness',
  },
  {
    id: 'housekeeping',
    title: 'Daily Cleaning & Laundry',
    description:
      'Everyday room sanitization, housekeeping support, and laundry services paired with high-speed Wi-Fi.',
    category: 'Living',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'binny',
    author: 'Binny Pahwa',
    role: 'Parent',
    timeframe: 'Google Review',
    quote:
      'As a mother, I recently had the opportunity to visit the girls PG accommodation where my daughter is staying, and I am thoroughly impressed. The place exuded a sense of safety and comfort that put my mind at ease.',
  },
  {
    id: 'kalash',
    author: 'Kalash Makhija',
    role: 'Student',
    timeframe: 'Resident for 7+ months',
    quote:
      'I have been at Belle Vie for 7 months now, and it offers wonderful services such as 4 meals with multiple options. Every room comes with a microwave, kettle, fridge, and TV making it feel homely and comfortable. Security system is up to mark.',
  },
  {
    id: 'aakriti',
    author: 'Aakriti Gulati',
    role: 'Student',
    timeframe: 'Christ University',
    quote:
      'Genuinely an amazing PG — the food, safety, and cleanliness are the cherry on top. My college Christ University is just a few meters away. Feels like home over here.',
  },
  {
    id: 'ashima',
    author: 'Ashima Saarsar',
    role: 'Student',
    timeframe: 'Google Review',
    quote:
      'The PG is clean, comfortable, and perfectly located. The staff is warm, welcoming, and always ready to help. The food is delicious and nutritious, and the Wi-Fi is fast and reliable. I felt safe and at home.',
  },
  {
    id: 'riya',
    author: 'Riya Kamath',
    role: 'Parent',
    timeframe: 'Google Review',
    quote:
      'As a parent, I am highly pleased with the PG where my daughter stays. Clean, spacious facilities with friendly staff ensuring safety and comfort. I genuinely appreciate the strict security measures and convenient location.',
  },
  {
    id: 'sanjeev',
    author: 'Sanjeev More',
    role: 'Parent',
    timeframe: 'Google Review',
    quote:
      'Talking from the safety measures till the food and comfort, everything has been to the point. The extra benefits of gym and play area have added on to its greatness.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'wings',
    question: 'Does Belle Vie offer accommodation for both boys and girls?',
    answer:
      'Yes. Belle Vie PG provides separate, dedicated accommodation towers for girls and boys, maintaining strict entry protocols and 24-hour reception.',
  },
  {
    id: 'location',
    question: 'How close is the residence to Christ University Yeshwanthpur?',
    answer:
      'Located at Belle Vie Arcade, Besides Christ University, HMT Layout, 100 Metres from Christ University Yeshwanthpur Campus with immediate access to shops and public transit.',
  },
  {
    id: 'meals',
    question: 'Are meals included in the monthly stay?',
    answer:
      'Yes. Residents receive four freshly prepared home-style meals every day — breakfast, lunch, evening snacks, and dinner — with rotating menu variety.',
  },
  {
    id: 'appliances',
    question: 'What appliances and amenities come inside the rooms?',
    answer:
      'Rooms are furnished with air conditioning, comfortable bedding, study furniture, high-speed Wi-Fi, plus in-room conveniences including a fridge, microwave, electric kettle, and TV.',
  },
  {
    id: 'safety',
    question: 'What safety and housekeeping measures are in place?',
    answer:
      'The building operates 24 hours with Face Recognition access control, Lady Security Guards, Lady Wardens, and CCTV surveillance across common areas, alongside daily room cleaning and laundry services.',
  },
  {
    id: 'terms',
    question: 'How can parents and students book a tour or check deposit terms?',
    answer:
      'Call 090084 85999 or request a walkthrough using the visit form on this page. We recommend reviewing room availability, monthly tariff, notice period, and deposit refund terms in writing at admission.',
  },
];
