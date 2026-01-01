export interface Deal {
  id: string;
  title: string;
  description: string;
  referralCode?: string;
  referralLink?: string;
  discount: string;
  used: boolean;
}

export interface ReferralApp {
  id: string;
  name: string;
  description: string;
  icon: string;
  tags: string[];
  deals: Deal[];
  gradientColors: [string, string];
}

export const mockReferralApps: ReferralApp[] = [
  {
    id: '1',
    name: 'Amazon',
    description: 'Online shopping and e-commerce',
    icon: '🛒',
    tags: ['Shopping', 'E-commerce'],
    gradientColors: ['#FF9A00', '#FF6B00'],
    deals: [
      {
        id: 'd1',
        title: 'Prime Membership',
        description: 'Get 30 days free Prime membership',
        referralCode: 'PRIME30FREE',
        discount: '30 days free',
        used: false,
      },
      {
        id: 'd2',
        title: 'First Order Discount',
        description: 'Save $10 on your first order',
        referralCode: 'FIRST10',
        discount: '$10 off',
        used: false,
      },
    ],
  },
  {
    id: '2',
    name: 'Uber',
    description: 'Ride sharing and delivery',
    icon: '🚗',
    tags: ['Transportation', 'Delivery'],
    gradientColors: ['#000000', '#434343'],
    deals: [
      {
        id: 'd3',
        title: 'First Ride Free',
        description: 'Get your first ride up to $15 free',
        referralLink: 'https://uber.com/invite/abc123',
        discount: 'Up to $15 off',
        used: false,
      },
    ],
  },
  {
    id: '3',
    name: 'Spotify',
    description: 'Music streaming service',
    icon: '🎵',
    tags: ['Music', 'Entertainment'],
    gradientColors: ['#1DB954', '#1ED760'],
    deals: [
      {
        id: 'd4',
        title: 'Premium Free Trial',
        description: '3 months of Premium for free',
        referralCode: 'SPOTIFY3M',
        discount: '3 months free',
        used: false,
      },
      {
        id: 'd5',
        title: 'Family Plan Discount',
        description: 'Save 50% on Family plan for 3 months',
        referralCode: 'FAM50OFF',
        discount: '50% off',
        used: false,
      },
    ],
  },
  {
    id: '4',
    name: 'Netflix',
    description: 'Streaming movies and TV shows',
    icon: '🎬',
    tags: ['Entertainment', 'Streaming'],
    gradientColors: ['#E50914', '#B20710'],
    deals: [
      {
        id: 'd6',
        title: 'First Month Free',
        description: 'Enjoy Netflix free for the first month',
        referralLink: 'https://netflix.com/join/free',
        discount: '1 month free',
        used: false,
      },
    ],
  },
  {
    id: '5',
    name: 'Airbnb',
    description: 'Vacation rentals and experiences',
    icon: '🏠',
    tags: ['Travel', 'Accommodation'],
    gradientColors: ['#FF385C', '#FF5A5F'],
    deals: [
      {
        id: 'd7',
        title: 'First Booking Credit',
        description: 'Get $40 off your first booking',
        referralCode: 'AIRBNB40',
        discount: '$40 off',
        used: false,
      },
      {
        id: 'd8',
        title: 'Experience Discount',
        description: 'Save 20% on experiences',
        referralCode: 'EXP20',
        discount: '20% off',
        used: false,
      },
    ],
  },
  {
    id: '6',
    name: 'DoorDash',
    description: 'Food delivery service',
    icon: '🍔',
    tags: ['Food', 'Delivery'],
    gradientColors: ['#FF3008', '#FF5A36'],
    deals: [
      {
        id: 'd9',
        title: 'Free Delivery',
        description: 'Get free delivery on first 3 orders',
        referralCode: 'DASH3FREE',
        discount: 'Free delivery',
        used: false,
      },
    ],
  },
  {
    id: '7',
    name: 'Headspace',
    description: 'Meditation and mindfulness app',
    icon: '🧘',
    tags: ['Health', 'Wellness'],
    gradientColors: ['#F77E6E', '#FF9E82'],
    deals: [
      {
        id: 'd10',
        title: 'Annual Plan Discount',
        description: 'Save 40% on annual subscription',
        referralLink: 'https://headspace.com/join/40off',
        discount: '40% off',
        used: false,
      },
    ],
  },
  {
    id: '8',
    name: 'Grammarly',
    description: 'Writing assistant and grammar checker',
    icon: '✍️',
    tags: ['Productivity', 'Education'],
    gradientColors: ['#15C39A', '#0FB386'],
    deals: [
      {
        id: 'd11',
        title: 'Premium Discount',
        description: 'Get 25% off Premium plan',
        referralCode: 'GRAMMAR25',
        discount: '25% off',
        used: false,
      },
      {
        id: 'd12',
        title: 'Business Plan Trial',
        description: 'Try Business plan free for 14 days',
        referralCode: 'BIZEARLY',
        discount: '14 days free',
        used: false,
      },
    ],
  },
];

export const getAllCategories = (): string[] => {
  const categories = new Set<string>();
  mockReferralApps.forEach(app => {
    app.tags.forEach(tag => categories.add(tag));
  });
  return Array.from(categories).sort();
};

export const getReferralApps = (): ReferralApp[] => {
  return mockReferralApps;
};

export const searchReferralApps = (query: string): ReferralApp[] => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return mockReferralApps;
  
  return mockReferralApps.filter(app =>
    app.name.toLowerCase().includes(lowerQuery) ||
    app.description.toLowerCase().includes(lowerQuery) ||
    app.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

export const filterByCategory = (category: string): ReferralApp[] => {
  if (!category || category === 'All') return mockReferralApps;
  return mockReferralApps.filter(app => app.tags.includes(category));
};
