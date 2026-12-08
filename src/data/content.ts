export const BRAND_INFO = {
  name: 'Aus Pure Foods',
  legalName: 'Allied Group Pty Ltd',
  parentCompany: 'Kissan Agro Foods Pvt Ltd (India)',
  tagline: 'Happiness in Every Meal · Stay Healthy',
  address: '2/9 Jersey Road, Bayswater VIC 3153, Australia',
  phonePrimary: '+61 485 514 000',
  phoneSecondary: '+61 436 669 205',
  whatsappNumber: '61485514000',
  email: 'admin@auspurefoods.com.au',
  capacity: '450+ Tons / Month',
  experience: '25+ Years Heritage',
  regions: ['Melbourne', 'Sydney'] as const,
  socials: {
    facebook: 'https://www.facebook.com/p/Aus-Pure-Foods-61567817263053/',
    instagram: 'https://www.instagram.com/auspurefoods/',
    youtube: 'https://www.youtube.com/auspurefoods/',
    maps: 'https://maps.app.goo.gl/w6Rep8ShDNnqgfWXA',
  },
};

export const FOUNDERS = [
  {
    name: 'Janak Raj',
    role: 'Co-Founder & Financial Strategist',
    credentials: 'Chartered Accountant · 25+ Years Industry Experience',
    bio: 'Brings over two decades of agro-processing leadership through our parent company Kissan Agro Foods Pvt Ltd in India, guiding quality governance and global supply chains.',
  },
  {
    name: 'Romil Garg',
    role: 'Co-Founder & Operations Director',
    credentials: 'Project Manager · Mechanical & Electrical Engineering',
    bio: 'Leads our automated Bayswater, Melbourne milling facility—combining precision engineering with traditional stone-chakki craft to produce 450 tons of pure flour every month.',
  },
];

export const MILLING_STEPS = [
  {
    step: '01',
    title: 'Australian Grain Sourcing',
    desc: 'We partner with trusted Australian farms to select plump, high-protein wheat, chana dal, and ancient millets.',
  },
  {
    step: '02',
    title: 'Multi-Stage Cleaning',
    desc: 'Every batch undergoes automated de-stoning, magnetic separation, and gravity grading to ensure 100% purity.',
  },
  {
    step: '03',
    title: 'Traditional Stone Grinding',
    desc: 'Slow, cool stone-milling preserves natural bran, wheat germ, and essential nutrients—never scorching the flour.',
  },
  {
    step: '04',
    title: 'Zero-Touch Hygienic Packing',
    desc: 'Our fully automated plant packs every bag with zero human touch, sealing in aroma and freshness for months.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Ritika Sharma',
    location: 'Melbourne, VIC',
    quote:
      "I've been using Aus Pure Chakki Atta for a few months now, and the quality is unmatched! The freshness, aroma, and texture remind me of homemade flour back in India. It cooks evenly and gives my rotis a soft, authentic taste every time.",
  },
  {
    name: 'Harpreet Singh',
    location: 'Tarneit, VIC',
    quote:
      'Rotis stay soft even the next morning. Knowing it is milled right here in Bayswater from 100% Australian wheat with zero maida gives our whole family peace of mind.',
  },
  {
    name: 'Meera Deshmukh',
    location: 'Parramatta, NSW',
    quote:
      'Their Coarse Besan for Besan Laddoo and Bhakri Atta are game-changers. Truly authentic danedar texture that you rarely find outside India.',
  },
];

export interface Recipe {
  id: string;
  title: string;
  date: string;
  prepTime: string;
  productUsed: string;
  summary: string;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: 'besan-kadhi',
    title: 'Besan Kadhi (Kadhi Pakora) – Tangy, Creamy & Comforting',
    date: '10 Dec 2025',
    prepTime: '35 mins',
    productUsed: 'Pure Chana Dal Besan 1kg',
    summary:
      'A classic North Indian comfort dish featuring soft, golden besan pakoras simmered in a velvety, spiced yogurt-besan gravy.',
    ingredients: [
      '1 cup Aus Pure Besan (for pakoras & slurry)',
      '1.5 cups sour yogurt (dahi), whisked smooth',
      '1 tsp Aus Pure Turmeric Powder & 1 tsp Jeera',
      'Curry leaves, mustard seeds, dry red chillies & hing',
    ],
    steps: [
      'Whisk 3 tbsp Besan with whisked yogurt, turmeric, salt, and 3 cups water until lump-free.',
      'Simmer gently for 20 minutes, stirring frequently until creamy and fragrant.',
      'Fry crisp onion-besan pakoras and drop them into the simmering kadhi.',
      'Finish with a sizzling ghee tadka of cumin, mustard seeds, curry leaves, and red chilli.',
    ],
  },
  {
    id: 'aate-ka-halwa',
    title: 'Aate ka Halwa (Kada Prasad) – Traditional Indian Sweet',
    date: '03 Oct 2025',
    prepTime: '20 mins',
    productUsed: 'Fine Chakki Atta',
    summary:
      'Rich, nutty, and deeply aromatic whole-wheat halwa slow-roasted in pure ghee—made effortlessly with stone-milled Chakki Atta.',
    ingredients: [
      '1 cup Aus Pure Fine Chakki Atta',
      '1 cup pure desi ghee',
      '1 cup raw sugar & 2.5 cups warm water',
      'Pinch of green cardamom powder',
    ],
    steps: [
      'Heat ghee in a heavy kadhai and roast the Chakki Atta on medium-low flame until deep golden and nutty.',
      'Carefully pour in warm sugar-water syrup while stirring continuously to prevent lumps.',
      'Cook until the halwa pulls away from the pan and releases glossy ghee.',
    ],
  },
  {
    id: 'besan-ke-laddu',
    title: 'Danedar Besan ke Laddu – Melt-in-Mouth Festive Sweet',
    date: '29 Sep 2025',
    prepTime: '30 mins',
    productUsed: 'Besan Laddoo (Coarse Besan) 1kg',
    summary:
      'Authentic grainy besan laddoos crafted with our specially milled coarse danedar besan for unbeatable texture and aroma.',
    ingredients: [
      '2 cups Aus Pure Coarse Besan (Laddoo Grade)',
      '3/4 cup pure ghee',
      '1 cup powdered boora / tagar sugar',
      'Roasted almonds, pistachios & cardamom',
    ],
    steps: [
      'Slow-roast coarse besan in ghee over low heat for 15–18 minutes until aromatic and golden-brown.',
      'Cool slightly until warm to the touch, then fold in sugar, cardamom, and chopped nuts.',
      'Roll into smooth, firm laddoos and store in an airtight jar.',
    ],
  },
  {
    id: 'lachha-paratha',
    title: 'Crispy Lachha Paratha – Flaky Whole-Wheat Layers',
    date: '28 Aug 2025',
    prepTime: '25 mins',
    productUsed: 'Chakki Atta 10kg',
    summary:
      'Restaurant-style multi-layered flaky whole-wheat parathas using 100% pure Chakki Atta—no maida required.',
    ingredients: [
      '2 cups Aus Pure Chakki Atta',
      '2 tbsp ghee or oil + extra for brushing',
      'Warm water & salt to taste',
    ],
    steps: [
      'Knead a soft, pliable dough with warm water and rest for 20 minutes.',
      'Roll thin, brush generously with ghee, dust with dry atta, and pleat like a paper fan.',
      'Coil into a spiral, roll gently, and cook on a hot tawa until crisp and golden.',
    ],
  },
  {
    id: 'pooran-poli',
    title: 'Pooran Poli – Traditional Maharashtrian Sweet Flatbread',
    date: '13 Oct 2025',
    prepTime: '45 mins',
    productUsed: 'Fine Chakki Atta',
    summary:
      'Delicate whole-wheat flatbreads stuffed with warm cardamom-scented chana dal and jaggery filling.',
    ingredients: [
      '1.5 cups Aus Pure Fine Chakki Atta',
      '1 cup chana dal, cooked & mashed with 1 cup jaggery',
      'Nutmeg, cardamom & ghee',
    ],
    steps: [
      'Prepare a soft, elastic dough with Fine Chakki Atta, a pinch of turmeric, and oil.',
      'Cook mashed chana dal with jaggery until thick and aromatic.',
      'Stuff dough balls with pooran, roll gently, and roast with ghee until golden.',
    ],
  },
  {
    id: 'besan-bhurji',
    title: 'Besan Bhurji – Quick, Protein-Rich Savoury Scramble',
    date: '13 Oct 2025',
    prepTime: '15 mins',
    productUsed: 'Pure Chana Dal Besan 1kg',
    summary:
      'A 15-minute plant-protein breakfast scramble made with pure chana dal besan, onions, tomatoes, and fresh coriander.',
    ingredients: [
      '1 cup Aus Pure Besan',
      '1 onion, 1 tomato, green chillies',
      '1/2 tsp Aus Pure Turmeric & Jeera',
    ],
    steps: [
      'Sauté cumin, onions, and tomatoes with turmeric and spices.',
      'Sprinkle in dry Besan and roast for 3 minutes, then splash 1/3 cup water and scramble until fluffy.',
    ],
  },
];

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ancient-indian-grains',
    title: 'Rediscovering Ancient Indian Grains in Modern Australian Kitchens',
    date: '07 Dec 2026',
    readTime: '4 min read',
    category: 'Nutrition & Heritage',
    excerpt:
      'From Bajra and Jowar to calcium-rich Ragi, traditional millets are making a powerful comeback in Melbourne and Sydney homes.',
    content: [
      'For generations, Indian households balanced wheat with seasonal millets like Bajra (pearl millet), Jowar (sorghum), Ragi (finger millet), and Jau (barley). Today, modern nutrition science confirms what our grandparents knew instinctively: rotating grains delivers broader micronutrients, steady energy, and natural gut-friendly fibre.',
      'At Aus Pure Foods, we stone-mill these ancient grains right here in Bayswater, Victoria, ensuring Australian families can enjoy fresh, unbleached millet flours without stale import shelf-life.',
    ],
  },
  {
    id: 'stone-milled-flours',
    title: 'Why Stone-Milled Chakki Atta Makes Softer Rotis',
    date: '27 Nov 2026',
    readTime: '5 min read',
    category: 'Milling Craft',
    excerpt:
      'High-speed steel roller mills strip away wheat germ and overheat the flour. Discover why slow stone-grinding changes everything.',
    content: [
      'Traditional chakki stone grinding operates at low temperatures, keeping the wheat kernel’s natural oils, bran, and germ intact. This preserves both the sweet wheat aroma and the starch structure that absorbs water evenly.',
      'The result? Dough that kneads effortlessly and rotis that puff on the tawa and stay soft in your lunchbox hours later—with 0% maida and zero chemical improvers.',
    ],
  },
  {
    id: 'store-atta-besan',
    title: 'How to Store Atta & Besan the Right Way in Australian Climates',
    date: '01 Dec 2026',
    readTime: '3 min read',
    category: 'Kitchen Tips',
    excerpt:
      'Keep your stone-milled flours fresh, aromatic, and pest-free from humid Sydney summers to Melbourne winters.',
    content: [
      'Because pure stone-milled flour contains natural wheat germ oils and zero artificial preservatives, proper storage keeps it tasting mill-fresh.',
      'Always transfer opened bags into airtight food-grade steel or glass containers, store away from stove steam, and keep bay leaves or whole cloves in the tin for natural freshness.',
    ],
  },
  {
    id: 'quality-besan-guide',
    title: '5 Delicious Snacks You Can Prepare with 100% Chana Dal Besan',
    date: '04 Dec 2026',
    readTime: '4 min read',
    category: 'Recipes & Ideas',
    excerpt:
      'From crispy street-style pakoras and protein-packed chillas to festive besan laddoos, pure chana dal besan is a pantry powerhouse.',
    content: [
      'Not all besan is equal—many commercial brands blend cheaper split peas. Pure 100% chana dal besan has a vibrant pale-gold hue, nutty aroma, and crisp frying behaviour.',
      'Try using our Fine Besan for lacy pakoras, dhokla, and kadhi, and switch to our Coarse Laddoo Besan when roasting sweets for Diwali or family celebrations.',
    ],
  },
];

export const FAQS = [
  {
    q: 'What makes Aus Pure Chakki Atta different from regular supermarket flour?',
    a: 'Our Chakki Atta is freshly stone-milled in Bayswater, Melbourne from 100% Australian-grown wheat. Slow stone grinding preserves the natural bran, germ, and dietary fibre—with 0% maida and zero preservatives—so your rotis stay softer for longer.',
  },
  {
    q: 'Is your Besan (Gram Flour) made from 100% pure chana dal?',
    a: 'Yes! Both our Fine Besan and Coarse Laddoo Besan are milled exclusively from 100% pure chana dal with no mixed pulse fillers.',
  },
  {
    q: 'Are your products certified organic?',
    a: 'Our products are not certified organic, but they are 100% Australian grown and milled in a fully automated, zero-human-touch facility with strict quality inspections and zero synthetic chemicals.',
  },
  {
    q: 'Which regions do you deliver to?',
    a: 'We deliver fresh across Melbourne (VIC) and Sydney (NSW) suburbs, and also supply wholesale and export orders worldwide from our Bayswater facility.',
  },
  {
    q: 'Do you offer bulk or wholesale pricing for supermarkets and restaurants?',
    a: 'Absolutely! With a capacity of 450+ tons per month, we supply grocers, restaurants, and distributors across Australia. Use our Get a Quote form or WhatsApp us on +61 485 514 000.',
  },
];

export interface SuburbEntry {
  name: string;
  postcode: string;
  state: 'VIC' | 'NSW';
  zone:
    | 'Melbourne East & Mill Hub'
    | 'Melbourne South-East & Casey'
    | 'Melbourne West & North'
    | 'Western Sydney Metro';
  cadence: string;
}

export const SUBURB_DIRECTORY: SuburbEntry[] = [
  // Melbourne East & Mill Hub (VIC)
  { name: 'Bayswater', postcode: '3153', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Blackburn', postcode: '3130', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Boronia', postcode: '3155', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Burwood', postcode: '3125', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Burwood East', postcode: '3151', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Doncaster', postcode: '3108', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Donvale', postcode: '3111', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Ferntree Gully', postcode: '3156', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Glen Waverley', postcode: '3150', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Heathmont', postcode: '3135', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Knoxfield', postcode: '3180', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Lysterfield', postcode: '3156', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Mitcham', postcode: '3132', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Mount Waverley', postcode: '3149', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Mulgrave', postcode: '3170', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Notting Hill', postcode: '3168', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Ringwood', postcode: '3134', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Rowville', postcode: '3178', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Scoresby', postcode: '3179', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Syndal', postcode: '3149', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Templestowe', postcode: '3106', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },
  { name: 'Vermont', postcode: '3133', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Vermont South', postcode: '3133', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Wantirna', postcode: '3152', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Wantirna South', postcode: '3152', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Same / Next-Day Dispatch' },
  { name: 'Wheelers Hill', postcode: '3150', state: 'VIC', zone: 'Melbourne East & Mill Hub', cadence: 'Twice Weekly & Express' },

  // Melbourne South-East & Casey Corridor (VIC)
  { name: 'Berwick', postcode: '3806', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Botanic Ridge', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Clayton', postcode: '3168', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: 'Twice Weekly & Express' },
  { name: 'Clyde', postcode: '3978', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Clyde North', postcode: '3978', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Cranbourne', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Cranbourne East', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Cranbourne North', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Cranbourne South', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Cranbourne West', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Dandenong', postcode: '3175', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: 'Twice Weekly & Express' },
  { name: 'Devon Meadows', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Doveton', postcode: '3177', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Eumemmerring', postcode: '3177', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Fountain Gate', postcode: '3805', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Hallam', postcode: '3803', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Hampton Park', postcode: '3976', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Junction Village', postcode: '3977', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Keysborough', postcode: '3173', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Lynbrook', postcode: '3975', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Lyndhurst (part)', postcode: '3975', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Narre Warren', postcode: '3805', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Narre Warren North', postcode: '3804', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Narre Warren South', postcode: '3805', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Noble Park', postcode: '3174', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Officer', postcode: '3809', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },
  { name: 'Pakenham', postcode: '3810', state: 'VIC', zone: 'Melbourne South-East & Casey', cadence: '48h Fresh Route' },

  // Melbourne West & North Growth Corridors (VIC)
  { name: 'Aintree', postcode: '3336', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Bonnie Brook', postcode: '3335', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Brookfield', postcode: '3338', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Burnside', postcode: '3023', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Burnside Heights', postcode: '3023', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Caroline Springs', postcode: '3023', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Cobblebank', postcode: '3338', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Craigieburn', postcode: '3064', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Deanside', postcode: '3336', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Diggers Rest', postcode: '3427', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Donnybrook', postcode: '3064', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Fieldstone', postcode: '3024', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Footscray', postcode: '3011', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Fraser Rise', postcode: '3336', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Hillside', postcode: '3037', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Hoppers Crossing', postcode: '3029', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Kalkallo', postcode: '3064', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Kurunjang', postcode: '3337', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Laverton', postcode: '3028', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Laverton North', postcode: '3026', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Laverton RAAF Base', postcode: '3027', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Manor Lakes', postcode: '3024', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Melton', postcode: '3337', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Melton South', postcode: '3338', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Melton West', postcode: '3337', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Mickleham', postcode: '3064', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Plumpton', postcode: '3335', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Point Cook', postcode: '3030', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Ravenhall', postcode: '3023', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Rockbank', postcode: '3335', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Sunshine', postcode: '3020', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Tarneit', postcode: '3029', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Taylors Hill', postcode: '3037', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Thomastown', postcode: '3074', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Truganina', postcode: '3029', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Werribee', postcode: '3030', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Werribee South', postcode: '3030', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Williams Landing', postcode: '3027', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Wollert', postcode: '3750', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },
  { name: 'Wyndham Vale', postcode: '3024', state: 'VIC', zone: 'Melbourne West & North', cadence: 'Scheduled Metro Route' },

  // Western Sydney Metro (NSW)
  { name: 'Blacktown', postcode: '2148', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Granville', postcode: '2142', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Harris Park', postcode: '2150', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Merrylands', postcode: '2160', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Parramatta', postcode: '2150', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Pendle Hill', postcode: '2145', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Prospect', postcode: '2148', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Seven Hills', postcode: '2147', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Toongabbie', postcode: '2146', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
  { name: 'Wentworthville', postcode: '2145', state: 'NSW', zone: 'Western Sydney Metro', cadence: 'Weekly Fresh Dispatch' },
];

export const MELBOURNE_SUBURBS = SUBURB_DIRECTORY
  .filter((s) => s.state === 'VIC')
  .map((s) => `${s.name} (${s.postcode})`)
  .sort((a, b) => a.localeCompare(b));

export const SYDNEY_SUBURBS = SUBURB_DIRECTORY
  .filter((s) => s.state === 'NSW')
  .map((s) => `${s.name} (${s.postcode})`)
  .sort((a, b) => a.localeCompare(b));
