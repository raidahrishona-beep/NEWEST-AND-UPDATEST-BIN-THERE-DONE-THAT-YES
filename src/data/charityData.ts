export type CharityScope = 'Indonesia' | 'Global & Indonesia';

export type CharityCause =
  | 'Rivers & Oceans'
  | 'Waste & Recycling'
  | 'Wildlife & Forests'
  | 'Reforestation & Mangroves'
  | 'Climate & Advocacy';

export interface EcoCharity {
  id: string;
  name: string;
  scope: CharityScope;
  locationDetail: string;
  cause: CharityCause;
  summary: string;
  donationImpact: string[];
  givingOptions: string;
  donateUrl: string;
  websiteLabel: string;
}

export const ECO_CHARITIES: EcoCharity[] = [
  {
    id: 'sungai-watch-donate',
    name: 'Sungai Watch',
    scope: 'Indonesia',
    locationDetail: 'Bali & East Java, Indonesia',
    cause: 'Rivers & Oceans',
    summary:
      'Designs, installs, and maintains floating river trash barriers across Indonesia to stop plastic waste before it flows into the ocean, then sorts and upcycles recovered materials.',
    donationImpact: [
      'Funds river barrier maintenance and daily waste collection crews',
      'Supports local sorting stations that turn river plastics into recycled boards',
    ],
    givingOptions: 'One-time or monthly donation',
    donateUrl: 'https://sungai.watch/donate',
    websiteLabel: 'sungai.watch/donate',
  },
  {
    id: 'wwf-indonesia',
    name: 'WWF-Indonesia',
    scope: 'Indonesia',
    locationDetail: 'Nationwide, Indonesia',
    cause: 'Wildlife & Forests',
    summary:
      'Works across the Indonesian archipelago to protect endangered wildlife, restore tropical forests and coral reefs, and partner with cities through the Plastic Smart Cities initiative.',
    donationImpact: [
      'Protects habitats for Sumatran tigers, orangutans, rhinos, and sea turtles',
      'Supports Plastic Smart Cities and sustainable community conservation',
    ],
    givingOptions: 'Monthly guardian or one-time gift',
    donateUrl: 'https://www.wwf.id/id/donasi',
    websiteLabel: 'wwf.id/id/donasi',
  },
  {
    id: 'lindungihutan-donate',
    name: 'LindungiHutan',
    scope: 'Indonesia',
    locationDetail: '30+ Coastal & Forest Sites, Indonesia',
    cause: 'Reforestation & Mangroves',
    summary:
      'Indonesian conservation platform letting anyone fund verified mangrove and native tree plantings directly with local coastal farmers and community forest groups.',
    donationImpact: [
      'Direct tree-by-tree funding for coastal mangroves that prevent abrasion',
      'Provides transparent planting updates and income for local nursery caretakers',
    ],
    givingOptions: 'Donate per tree or campaign',
    donateUrl: 'https://lindungihutan.com',
    websiteLabel: 'lindungihutan.com',
  },
  {
    id: 'role-foundation',
    name: 'R.O.L.E. Foundation — ZeroWaste Center',
    scope: 'Indonesia',
    locationDetail: 'Nusa Dua & South Bali, Indonesia',
    cause: 'Waste & Recycling',
    summary:
      'Non-profit running Bali’s hands-on ZeroWaste Center, combining practical waste sorting, composting, and plastic recycling with vocational sustainability education for women.',
    donationImpact: [
      'Funds zero-waste sorting workshops for Indonesian students and residents',
      'Supports eco-hospitality scholarships and community composting hubs',
    ],
    givingOptions: 'One-time or recurring support',
    donateUrl: 'https://rolefoundation.org/donate/',
    websiteLabel: 'rolefoundation.org',
  },
  {
    id: 'the-ocean-cleanup',
    name: 'The Ocean Cleanup',
    scope: 'Global & Indonesia',
    locationDetail: 'Global Oceans & Jakarta River Interceptor',
    cause: 'Rivers & Oceans',
    summary:
      'Non-profit engineering organization removing legacy ocean plastic and deploying solar-powered Interceptor vessels in the world’s most polluted rivers—including Indonesia.',
    donationImpact: [
      'Operates solar river Interceptors that extract plastic before it hits the sea',
      'Funds marine plastic extraction and certified recycling research',
    ],
    givingOptions: 'One-time or monthly supporter',
    donateUrl: 'https://theoceancleanup.com/donate/',
    websiteLabel: 'theoceancleanup.com',
  },
  {
    id: 'walhi-indonesia',
    name: 'WALHI (Friends of the Earth Indonesia)',
    scope: 'Indonesia',
    locationDetail: '28 Provincial Chapters, Indonesia',
    cause: 'Climate & Advocacy',
    summary:
      'Indonesia’s largest and oldest independent grassroots environmental forum advocating for clean air, river protection, forest preservation, and community climate resilience.',
    donationImpact: [
      'Backs community-led environmental defense and ecological restoration',
      'Funds public research on waste pollution, peatland fires, and clean energy',
    ],
    givingOptions: 'Community supporter contribution',
    donateUrl: 'https://www.walhi.or.id',
    websiteLabel: 'walhi.or.id',
  },
  {
    id: 'bos-foundation',
    name: 'Borneo Orangutan Survival Foundation (BOSF)',
    scope: 'Indonesia',
    locationDetail: 'Central & East Kalimantan, Indonesia',
    cause: 'Wildlife & Forests',
    summary:
      'Indonesian non-profit dedicated to rescuing, rehabilitating, and releasing threatened Bornean orangutans while protecting and reforesting vital peatland rainforest habitats.',
    donationImpact: [
      'Supports forest school care, medical treatment, and wildlife release programs',
      'Funds peatland fire prevention and rainforest corridor restoration',
    ],
    givingOptions: 'Adopt an orangutan or one-time gift',
    donateUrl: 'https://www.orangutan.or.id/donate',
    websiteLabel: 'orangutan.or.id/donate',
  },
  {
    id: 'plastic-bank',
    name: 'Plastic Bank',
    scope: 'Global & Indonesia',
    locationDetail: 'Bali, Java, Lombok & Coastal Regions',
    cause: 'Waste & Recycling',
    summary:
      'Builds ethical plastic collection ecosystems in coastal communities across Indonesia and beyond, exchanging recovered ocean-bound plastic for reliable household income and social benefits.',
    donationImpact: [
      'Stops ocean-bound plastic while improving livelihoods for local collectors',
      'Expands verified collection branches and recycling infrastructure',
    ],
    givingOptions: 'Impact contribution & partnerships',
    donateUrl: 'https://plasticbank.com',
    websiteLabel: 'plasticbank.com',
  },
  {
    id: 'divers-clean-action-support',
    name: 'Divers Clean Action (DCA)',
    scope: 'Indonesia',
    locationDetail: 'Kepulauan Seribu & Coastal Indonesia',
    cause: 'Rivers & Oceans',
    summary:
      'Youth-driven Indonesian marine NGO empowering coastal islanders with waste sorting systems, underwater reef cleanups, and citizen-science marine debris monitoring.',
    donationImpact: [
      'Equips remote island villages with practical recycling and sorting facilities',
      'Funds youth marine conservation fellowships and coral-reef cleanups',
    ],
    givingOptions: 'Direct program support & campaigns',
    donateUrl: 'https://www.diverscleanaction.org',
    websiteLabel: 'diverscleanaction.org',
  },
  {
    id: 'rainforest-action-network',
    name: 'Rainforest Action Network (RAN)',
    scope: 'Global & Indonesia',
    locationDetail: 'Global · Protecting Sumatra’s Leuser Ecosystem',
    cause: 'Climate & Advocacy',
    summary:
      'Global environmental non-profit partnering with frontline Indonesian communities to defend ancient tropical rainforests like Sumatra’s Leuser Ecosystem and peatlands.',
    donationImpact: [
      'Supports Indigenous and local forest-protection monitoring teams',
      'Drives corporate zero-deforestation and climate accountability campaigns',
    ],
    givingOptions: 'One-time or monthly donation',
    donateUrl: 'https://www.ran.org/donate/',
    websiteLabel: 'ran.org/donate',
  },
];

export const SMART_GIVING_TIPS = [
  {
    title: 'Give Directly on Official Sites',
    detail:
      'Every button below sends you straight to the charity’s own official donation page—Bin There, Done That takes zero fees and never handles payment data.',
  },
  {
    title: 'Small Monthly Gifts Go Far',
    detail:
      'Even modest recurring donations help river-cleanup crews and wildlife centers plan barrier maintenance, gloves, and sorting staff year-round.',
  },
  {
    title: 'Pair Giving With Daily Habits',
    detail:
      'Combining real donations with home waste sorting multiplies your impact—reducing new trash while funding cleanup of what is already out there.',
  },
];
