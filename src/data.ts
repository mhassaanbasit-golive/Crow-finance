export interface Transaction {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: string;
  image: string;
  category: string;
  squareFootage: string;
  acquisitionPrice: string;
  capitalStructure: string;
  debtProvider: string;
  equityPartner: string;
  sponsor: string;
  occupancy: string;
  yearBuilt: string;
  zoning: string;
  holdingPeriod: string;
  exitStrategy: string;
  gallery: string[];
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface AssetManagementSection {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface PropertyType {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
}

export interface Testimonial {
  id: string;
  company: string;
  quote: string;
  author: string;
}

export const EXCLUDED_WORDS = [
  "Seamless", "Elevate", "Unlock", "Game-changer", "Synergy", 
  "Leverage", "Robust", "Cutting-edge", "Digital", "Innovative"
];

export const SERVICES_DATA: Service[] = [
  {
    id: "pursuit-modeling",
    title: "Pursuit Modeling",
    image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We provide the analytical framework to evaluate acquisition opportunities and model complex capital structures. This disciplined process supports informed capital allocation."
  },
  {
    id: "capital-structure",
    title: "Capital Structure",
    image: "https://images.pexels.com/photos/37347/pexels-photo-37347.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We optimize debt and equity ratios to maximize returns while managing risk. Our structures align capital configurations with project risk profiles."
  },
  {
    id: "financing-memorandum",
    title: "Financing Memorandum",
    image: "https://images.pexels.com/photos/459728/pexels-photo-459728.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We prepare comprehensive financing memorandums to attract lenders and investors. These professional packages convey clear asset values and solid returns."
  },
  {
    id: "equity-debt-financing",
    title: "Equity & Debt Financing",
    image: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We source and structure debt and equity financing for commercial real estate projects. Our long-standing capital relationships secure competitive terms."
  },
  {
    id: "debt-financing",
    title: "Debt Financing",
    image: "https://images.pexels.com/photos/439416/pexels-photo-439416.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We arrange land acquisition, construction, mezzanine, and permanent debt financing. We serve developers with customized financing options."
  },
  {
    id: "equity-placement",
    title: "Equity Placement",
    image: "https://images.pexels.com/photos/1486785/pexels-photo-1486785.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We raise institutional and private equity for development projects. Our access to private capital pools facilitates successful joint ventures."
  },
  {
    id: "co-development",
    title: "Co-Development",
    image: "https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We partner with investors and developers to co-develop residential and commercial properties. We contribute capital and execution experience."
  }
];

export const ASSET_MANAGEMENT_DATA: AssetManagementSection[] = [
  {
    id: "acquisition",
    title: "During Acquisition",
    image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We provide due diligence services, tax identification, and closing coordination for new assets. This ensures a transparent transfer of property ownership."
  },
  {
    id: "holding",
    title: "During Holding Period",
    image: "https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We provide annual budgets, quarterly reporting, and monthly operational oversight. Our supervision keeps properties aligned with their financial models."
  },
  {
    id: "disposition",
    title: "Disposition",
    image: "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "We prepare assets for sale and manage the disposition process. We represent sponsors to realize capital appreciation from completed assets."
  }
];

export const PROPERTY_TYPES_DATA: PropertyType[] = [
  {
    id: "residential-land",
    title: "Residential Land",
    image: "https://images.pexels.com/photos/4606770/pexels-photo-4606770.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Strategic acreage designated for single-family housing developments with manicured green grass. We structure acquisitions that support active home building pipelines."
  },
  {
    id: "commercial-land",
    title: "Commercial Land",
    image: "https://images.pexels.com/photos/3796556/pexels-photo-3796556.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "High-value land zoned for commercial, mixed-use, or corporate development under a bright blue sky. Our team models layouts to maximize buildable square footage."
  },
  {
    id: "retail",
    title: "Retail",
    image: "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Dynamic shopping centers, neighborhood plazas, and single-tenant assets with prominent storefronts. We evaluate foot traffic patterns and local demographics."
  },
  {
    id: "office",
    title: "Office",
    image: "https://images.pexels.com/photos/378268/pexels-photo-378268.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Modern professional glass structures from mid-rise buildings to urban corporate centers under clear sunlight. We structure financing for primary employment markets."
  },
  {
    id: "seniors-housing",
    title: "Seniors Housing / Assisted Living",
    image: "https://images.pexels.com/photos/302083/pexels-photo-302083.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Purpose-built facilities for senior residents requiring dedicated support in clean suburban neighborhoods. We model demographic curves to ensure long-term stability."
  },
  {
    id: "residential-horizontal",
    title: "Residential (Horizontal) Development",
    image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Planned master communities consisting of modern detached homes and green areas under bright sunlight. Our capital designs fund extensive ground infrastructure."
  },
  {
    id: "residential-vertical",
    title: "Residential (Vertical) Development",
    image: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "High-density residential towers and luxury urban condominiums. We source construction capital tailored for multi-year vertical builds under bright blue skies."
  },
  {
    id: "industrial",
    title: "Industrial",
    image: "https://images.pexels.com/photos/257853/pexels-photo-257853.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Distribution facilities, logistics hubs, and specialized light manufacturing warehouses under crisp morning daylight. We fund assets located near critical transport corridors."
  },
  {
    id: "resort",
    title: "Resort",
    image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Premium destination hotels and recreational properties under a bright daytime sky. Our strategies match seasonal demand cycles with stable equity structures."
  },
  {
    id: "lifestyle-development",
    title: "Life-Style Development",
    image: "https://images.pexels.com/photos/256150/pexels-photo-256150.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Pedestrian-friendly mixed-use communities combining residential, retail, and public spaces under clean daylight. We finance projects that create community focus."
  },
  {
    id: "mineral-royalty",
    title: "Mineral & Royalty Assets",
    image: "https://images.pexels.com/photos/162568/pexels-photo-162568.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    description: "Subsurface rights and royalty structures providing passive resource income under natural sunlight. We evaluate production curves and geological reservoir quality."
  }
];

export const TRANSACTIONS_DATA: Transaction[] = [
  {
    id: "shady-oaks-i",
    slug: "shady-oaks-i",
    title: "Shady Oaks Phase I",
    location: "Dallas, TX",
    price: "$4.2M",
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Residential Land",
    squareFootage: "280,000 Sq Ft",
    acquisitionPrice: "$4,200,000",
    capitalStructure: "60% Debt / 40% Equity",
    debtProvider: "Pinnacle Bank",
    equityPartner: "Crow Financial Partners",
    sponsor: "Shady Oaks Development",
    occupancy: "95%",
    yearBuilt: "2021",
    zoning: "Mixed-Use",
    holdingPeriod: "5-7 Years",
    exitStrategy: "Sale to Institutional Investor",
    gallery: [
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "A premier single-family horizontal ground development transaction situated in the high-growth residential corridor. The acquisition of raw land was optimized with standard zoning enhancements."
  },
  {
    id: "255-terrell-lp",
    slug: "255-terrell-lp",
    title: "255 Terrell LP",
    location: "Terrell, TX",
    price: "$2.8M",
    image: "https://images.pexels.com/photos/461940/pexels-photo-461940.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Commercial Land",
    squareFootage: "190,000 Sq Ft",
    acquisitionPrice: "$2,800,000",
    capitalStructure: "65% Debt / 35% Equity",
    debtProvider: "Texas First Bank",
    equityPartner: "Crow Financial Partners",
    sponsor: "Terrell Holdings LLC",
    occupancy: "100%",
    yearBuilt: "2022",
    zoning: "Commercial / General",
    holdingPeriod: "3-5 Years",
    exitStrategy: "Pre-Development Land Sale",
    gallery: [
      "https://images.pexels.com/photos/461940/pexels-photo-461940.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/3796556/pexels-photo-3796556.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "Acquisition of strategic commercial acreage zoned for high-volume retail and logistics placements. Underwritten to support rapid logistical buildout."
  },
  {
    id: "frisco-market-center",
    slug: "frisco-market-center",
    title: "Frisco Market Center",
    location: "Frisco, TX",
    price: "$8.5M",
    image: "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Retail",
    squareFootage: "410,000 Sq Ft",
    acquisitionPrice: "$8,500,000",
    capitalStructure: "55% Debt / 45% Equity",
    debtProvider: "PlainsCapital Bank",
    equityPartner: "Crow Private Capital Pool",
    sponsor: "Frisco Retail Advisors",
    occupancy: "98%",
    yearBuilt: "2019",
    zoning: "Commercial / Retail",
    holdingPeriod: "7-10 Years",
    exitStrategy: "Refinance & Hold",
    gallery: [
      "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/584399/pexels-photo-584399.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "An open-air premier retail shopping core containing highly stable regional anchor tenants under long-term leases."
  },
  {
    id: "parker-square",
    slug: "parker-square",
    title: "Parker Square",
    location: "Flower Mound, TX",
    price: "$6.1M",
    image: "https://images.pexels.com/photos/256150/pexels-photo-256150.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Life-Style Development",
    squareFootage: "185,000 Sq Ft",
    acquisitionPrice: "$6,100,000",
    capitalStructure: "70% Debt / 30% Equity",
    debtProvider: "Veritex Community Bank",
    equityPartner: "Crow Financial Partners",
    sponsor: "Flower Mound Partners",
    occupancy: "92%",
    yearBuilt: "2018",
    zoning: "Mixed-Use",
    holdingPeriod: "5 Years",
    exitStrategy: "Institutional Sale",
    gallery: [
      "https://images.pexels.com/photos/256150/pexels-photo-256150.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/378268/pexels-photo-378268.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/1486785/pexels-photo-1486785.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "A mixed-use lifestyle node blending local administrative offices, boutique ground floor retail, and beautiful walking areas."
  },
  {
    id: "prestonwood-court",
    slug: "prestonwood-court",
    title: "Prestonwood Court Assisted Living",
    location: "Dallas, TX",
    price: "$12.4M",
    image: "https://images.pexels.com/photos/302083/pexels-photo-302083.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Seniors Housing / Assisted Living",
    squareFootage: "312,000 Sq Ft",
    acquisitionPrice: "$12,400,000",
    capitalStructure: "60% Debt / 40% Equity",
    debtProvider: "Frost Bank",
    equityPartner: "Crow Financial Partners",
    sponsor: "Prestonwood Senior Living LP",
    occupancy: "96%",
    yearBuilt: "2020",
    zoning: "Seniors Housing / Medical",
    holdingPeriod: "7-9 Years",
    exitStrategy: "Recapitalization",
    gallery: [
      "https://images.pexels.com/photos/302083/pexels-photo-302083.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "An institutional-grade seniors housing asset focused on luxury assisted living care in a high-income Dallas submarket."
  },
  {
    id: "mira-lagos",
    slug: "mira-lagos",
    title: "Mira Lagos",
    location: "Dallas, TX",
    price: "$9.7M",
    image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Residential (Horizontal) Development",
    squareFootage: "620,000 Sq Ft",
    acquisitionPrice: "$9,700,000",
    capitalStructure: "58% Debt / 42% Equity",
    debtProvider: "Texas Capital Bank",
    equityPartner: "Crow Joint Ventures",
    sponsor: "Mira Lagos Development Group",
    occupancy: "100%",
    yearBuilt: "2023",
    zoning: "Residential PUD",
    holdingPeriod: "5 Years",
    exitStrategy: "Lot Takedown Sale",
    gallery: [
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/4606770/pexels-photo-4606770.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/1428277/pexels-photo-1428277.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "Underwriting and structural coordination for a massive master-planned residential community featuring dynamic lake amenities."
  },
  {
    id: "star-riverside-i",
    slug: "star-riverside-i",
    title: "Star Riverside Phase I",
    location: "Dallas, TX",
    price: "$5.3M",
    image: "https://images.pexels.com/photos/2980955/pexels-photo-2980955.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Commercial Land",
    squareFootage: "240,000 Sq Ft",
    acquisitionPrice: "$5,300,000",
    capitalStructure: "62% Debt / 38% Equity",
    debtProvider: "Comerica Bank",
    equityPartner: "Crow Financial Partners",
    sponsor: "Star Riverside Developers",
    occupancy: "100%",
    yearBuilt: "2024",
    zoning: "Commercial / Industrial",
    holdingPeriod: "4-6 Years",
    exitStrategy: "JV Refinancing",
    gallery: [
      "https://images.pexels.com/photos/2980955/pexels-photo-2980955.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/3796556/pexels-photo-3796556.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/257853/pexels-photo-257853.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "Strategic riverfront acreage underwritten to facilitate multi-story logistics hubs or corporate campus consolidation."
  },
  {
    id: "powerhouse-mckinney",
    slug: "powerhouse-mckinney",
    title: "Powerhouse McKinney",
    location: "McKinney, TX",
    price: "$7.9M",
    image: "https://images.pexels.com/photos/257853/pexels-photo-257853.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Industrial",
    squareFootage: "350,000 Sq Ft",
    acquisitionPrice: "$7,900,000",
    capitalStructure: "65% Debt / 35% Equity",
    debtProvider: "Pinnacle Bank",
    equityPartner: "Crow Financial Partners",
    sponsor: "McKinney Logistics LP",
    occupancy: "100%",
    yearBuilt: "2022",
    zoning: "Light Industrial",
    holdingPeriod: "6 Years",
    exitStrategy: "Portfolio Sale",
    gallery: [
      "https://images.pexels.com/photos/257853/pexels-photo-257853.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/439416/pexels-photo-439416.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "Highly efficient logistics facility optimized with extensive loading dock bays and excellent arterial road connections."
  },
  {
    id: "la-vida",
    slug: "la-vida",
    title: "La Vida",
    location: "Dallas, TX",
    price: "$3.6M",
    image: "https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Residential Land",
    squareFootage: "120,000 Sq Ft",
    acquisitionPrice: "$3,600,000",
    capitalStructure: "55% Debt / 45% Equity",
    debtProvider: "Simmons Bank",
    equityPartner: "Crow Financial Partners",
    sponsor: "La Vida Homes LP",
    occupancy: "100%",
    yearBuilt: "2023",
    zoning: "Residential Multi-Family",
    holdingPeriod: "3 Years",
    exitStrategy: "Sale to General Partner",
    gallery: [
      "https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/1428277/pexels-photo-1428277.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/4606770/pexels-photo-4606770.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "Multi-family zone land layout with premium frontage, fully underwritten for medium-density townhomes."
  },
  {
    id: "starwood",
    slug: "starwood",
    title: "Starwood",
    location: "Frisco, TX",
    price: "$11.2M",
    image: "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    category: "Retail",
    squareFootage: "390,000 Sq Ft",
    acquisitionPrice: "$11,200,000",
    capitalStructure: "60% Debt / 40% Equity",
    debtProvider: "Frost Bank",
    equityPartner: "Crow Private Syndicate",
    sponsor: "Starwood Commercial LP",
    occupancy: "97%",
    yearBuilt: "2021",
    zoning: "Commercial / Retail",
    holdingPeriod: "5-7 Years",
    exitStrategy: "Institutional Realization",
    gallery: [
      "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/37347/pexels-photo-37347.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    ],
    description: "Premium neighborhood grocery-anchored retail facility underwritten to leverage regional commercial expansion trends."
  }
];

export const JOURNAL_DATA: JournalArticle[] = [
  {
    id: "capital-markets",
    title: "Shifting Capital Architectures in North Texas Real Estate",
    description: "Capital structures are undergoing adjustments in response to broader interest rate cycles. We outline the financing methods guiding successful developers in the Dallas commercial markets.",
    date: "August 15, 2026",
    image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
  },
  {
    id: "mineral-rights",
    title: "The Valuation Criteria for Mineral and Royalty Portfolios",
    description: "Energy mineral assets offer a stable passive return stream to diversify real estate holdings. Our analysis examines sub-surface rights structures in current Texas developments.",
    date: "August 02, 2026",
    image: "https://images.pexels.com/photos/162568/pexels-photo-162568.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
  },
  {
    id: "seniors-housing-underwriting",
    title: "Underwriting Specialized Care and Seniors Housing Placements",
    description: "Assisted living properties require highly specialized financial models to address unique operational overheads. We discuss stable underwriting frameworks for developers.",
    date: "July 24, 2026",
    image: "https://images.pexels.com/photos/302083/pexels-photo-302083.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "oakmont",
    company: "Oakmont Capital",
    quote: "The Crow Finance team has been a tremendous help to us on numerous deals. Their analysis capability and broad financial contacts have enabled us to close deals on unusually short time frames.",
    author: "William B. Grant, Oakmont Capital"
  },
  {
    id: "hanover",
    company: "Hanover Property Company",
    quote: "We have done business with Crow Finance for many years. The Crow people are knowledgeable and experienced. They are adept at providing quick and creative financial solutions.",
    author: "Richard E. LeBlanc, Hanover Property Company"
  },
  {
    id: "tower",
    company: "The Tower Group, Inc.",
    quote: "The Crow Finance team has a close association with Tower Group going back over twenty-five years. Their expertise in working closely with us in preparing and documenting our deals has proved invaluable.",
    author: "John Zouzelka, The Tower Group, Inc."
  }
];

export const TEAM_DATA = [
  {
    name: "King A. Crow",
    role: "Founder & Principal",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    bio: [
      "Over 45 years of continuous commercial real estate finance and investment experience across regional markets.",
      "A graduate of Southern Methodist University, he has guided capital placements through multiple market cycles."
    ]
  },
  {
    name: "Peter S. Crow",
    role: "Principal",
    image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    bio: [
      "Over 17 years of experience in direct deal sourcing, underwriting, and structuring joint venture real estate equity.",
      "His background encompasses property valuations, debt structuring, and regional mineral rights management."
    ]
  }
];
