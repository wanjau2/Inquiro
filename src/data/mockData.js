// Sample articles data
export const articles = [
  {
    id: 1,
    slug: 'investigation-reveals-massive-infrastructure-corruption',
    title: 'Investigation Reveals Massive Infrastructure Corruption in East Africa',
    excerpt: 'A six-month investigation uncovers systematic corruption in major infrastructure projects across Kenya, Uganda, and Tanzania, with an estimated $2.3 billion in misallocated funds.',
    content: `
      <p>In what may be one of the most significant investigative findings in recent African journalism history, Inquiro has uncovered a network of corruption spanning three East African nations, involving contractors, government officials, and international financiers.</p>
      
      <h2>The Investigation</h2>
      <p>Our team spent six months collecting documents, interviewing whistleblowers, and tracing financial transactions across multiple jurisdictions. What emerged was a troubling pattern of bid-rigging, phantom projects, and systematic overpricing.</p>
      
      <h2>Key Findings</h2>
      <ul>
        <li>Over $2.3 billion in infrastructure funds have been misallocated since 2018</li>
        <li>At least 47 government officials across three countries are implicated</li>
        <li>Shell companies registered in tax havens were used to funnel money</li>
        <li>Several "completed" projects exist only on paper</li>
      </ul>
      
      <h2>Government Response</h2>
      <p>Officials from all three countries have been contacted for comment. The Kenyan Anti-Corruption Commission has announced it will launch its own investigation based on our findings.</p>
      
      <blockquote>"This investigation represents the kind of accountability journalism Africa desperately needs," said Dr. Amina Okafor, Director of the African Transparency Initiative.</blockquote>
      
      <h2>What Happens Next</h2>
      <p>Inquiro will continue to follow this story as it develops. We encourage anyone with additional information to contact our secure tip line.</p>
    `,
    category: 'Politics',
    categorySlug: 'politics',
    author: {
      id: 1,
      name: 'Kwame Asante',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      bio: 'Senior Investigative Journalist with 15 years of experience covering governance and accountability in Africa.'
    },
    publishedAt: '2026-02-27',
    readTime: 12,
    featuredImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop',
    isFactChecked: true,
    isFeatured: true,
    views: 45230,
    tags: ['corruption', 'infrastructure', 'east-africa', 'investigation'],
    references: [
      { title: 'World Bank Infrastructure Report 2025', url: '#' },
      { title: 'African Development Bank Annual Review', url: '#' }
    ]
  },
  {
    id: 2,
    slug: 'african-tech-startups-raise-record-funding',
    title: 'African Tech Startups Raise Record $8.7 Billion in 2025',
    excerpt: 'Continental tech ecosystem reaches new milestone as investors pour capital into fintech, healthtech, and agritech ventures across 32 countries.',
    content: `
      <p>Africa's technology sector has achieved another landmark year, with startups across the continent raising a combined $8.7 billion in 2025 – a 34% increase from the previous year.</p>
      
      <h2>Leading Sectors</h2>
      <p>Fintech continues to dominate, accounting for 42% of all funding. Healthtech emerged as a strong second with 23%, driven by innovations in telemedicine and diagnostic tools.</p>
      
      <h2>Country Breakdown</h2>
      <ul>
        <li>Nigeria: $2.8 billion across 127 deals</li>
        <li>Kenya: $1.9 billion across 89 deals</li>
        <li>South Africa: $1.6 billion across 74 deals</li>
        <li>Egypt: $1.2 billion across 56 deals</li>
      </ul>
    `,
    category: 'Business & Economy',
    categorySlug: 'business-economy',
    author: {
      id: 2,
      name: 'Fatima Diallo',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      bio: 'Business correspondent specializing in African markets and entrepreneurship.'
    },
    publishedAt: '2026-02-26',
    readTime: 8,
    featuredImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&h=600&fit=crop',
    isFactChecked: true,
    isFeatured: true,
    views: 32100,
    tags: ['technology', 'startups', 'investment', 'fintech'],
    references: []
  },
  {
    id: 3,
    slug: 'continental-education-reform-gains-momentum',
    title: 'Continental Education Reform Initiative Gains Momentum',
    excerpt: 'The African Union\'s ambitious plan to standardize education quality across member states enters its second phase with $4.5 billion in new commitments.',
    content: `
      <p>The African Union's Education for All initiative has secured major new funding commitments as it enters Phase 2, targeting improved learning outcomes for 300 million students.</p>
      
      <h2>Program Highlights</h2>
      <ul>
        <li>Teacher training programs in 42 countries</li>
        <li>Digital learning infrastructure for rural schools</li>
        <li>Standardized curriculum frameworks</li>
        <li>Youth skills development partnerships</li>
      </ul>
    `,
    category: 'Education & Youth',
    categorySlug: 'education-youth',
    author: {
      id: 3,
      name: 'Dr. Amara Okonkwo',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
      bio: 'Education policy analyst and former advisor to the AU Education Commission.'
    },
    publishedAt: '2026-02-25',
    readTime: 10,
    featuredImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=600&fit=crop',
    isFactChecked: true,
    isFeatured: true,
    views: 28750,
    tags: ['education', 'african-union', 'policy', 'youth'],
    references: []
  },
  {
    id: 4,
    slug: 'election-commission-announces-new-security-measures',
    title: 'Election Commission Announces New Digital Security Measures',
    excerpt: 'Ahead of upcoming elections, the continental election body unveils blockchain-based verification system to enhance transparency.',
    content: `<p>In a groundbreaking move for electoral integrity in Africa, the Pan-African Election Commission has announced the implementation of blockchain technology for voter verification and result transmission.</p>`,
    category: 'Politics',
    categorySlug: 'politics',
    author: {
      id: 4,
      name: 'Samuel Mensah',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      bio: 'Political affairs correspondent covering governance across West Africa.'
    },
    publishedAt: '2026-02-24',
    readTime: 6,
    featuredImage: 'https://images.unsplash.com/photo-1494172892981-ce47ca4a4ce4?w=1200&h=600&fit=crop',
    isFactChecked: true,
    isFeatured: false,
    views: 19200,
    tags: ['elections', 'technology', 'governance', 'transparency'],
    references: []
  },
  {
    id: 5,
    slug: 'african-free-trade-area-reaches-milestone',
    title: 'AfCFTA Reaches $1 Trillion Intra-African Trade Milestone',
    excerpt: 'The African Continental Free Trade Area achieves historic trade volumes as barriers continue to fall between member states.',
    content: `<p>The African Continental Free Trade Area has reached a significant milestone, with intra-African trade volumes surpassing $1 trillion for the first time since the agreement came into effect.</p>`,
    category: 'Business & Economy',
    categorySlug: 'business-economy',
    author: {
      id: 2,
      name: 'Fatima Diallo',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      bio: 'Business correspondent specializing in African markets and entrepreneurship.'
    },
    publishedAt: '2026-02-23',
    readTime: 7,
    featuredImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop',
    isFactChecked: true,
    isFeatured: false,
    views: 24500,
    tags: ['trade', 'afcfta', 'economy', 'pan-african'],
    references: []
  },
  {
    id: 6,
    slug: 'youth-unemployment-crisis-demands-urgent-action',
    title: 'Youth Unemployment Crisis Demands Urgent Policy Action',
    excerpt: 'New data shows 65% of Africans under 25 are either unemployed or underemployed, prompting calls for comprehensive reform.',
    content: `<p>A comprehensive study released today paints a stark picture of youth employment across Africa, with alarming statistics that demand immediate policy intervention.</p>`,
    category: 'Education & Youth',
    categorySlug: 'education-youth',
    author: {
      id: 3,
      name: 'Dr. Amara Okonkwo',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
      bio: 'Education policy analyst and former advisor to the AU Education Commission.'
    },
    publishedAt: '2026-02-22',
    readTime: 9,
    featuredImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=600&fit=crop',
    isFactChecked: true,
    isFeatured: false,
    views: 31200,
    tags: ['unemployment', 'youth', 'economy', 'policy'],
    references: []
  }
];

export const categories = [
  { id: 1, name: 'Politics', slug: 'politics', description: 'Political news, governance, and policy analysis', count: 234 },
  { id: 2, name: 'Business & Economy', slug: 'business-economy', description: 'Markets, finance, and economic development', count: 189 },
  { id: 3, name: 'Education & Youth', slug: 'education-youth', description: 'Education policy, youth development, and skills', count: 156 },
  { id: 4, name: 'Health', slug: 'health', description: 'Public health, healthcare systems, and medical breakthroughs', count: 98 },
  { id: 5, name: 'Technology', slug: 'technology', description: 'Tech innovation, digital transformation, and startups', count: 145 },
  { id: 6, name: 'Environment', slug: 'environment', description: 'Climate change, conservation, and sustainability', count: 87 }
];

export const tags = [
  { id: 1, name: 'corruption', count: 45 },
  { id: 2, name: 'elections', count: 38 },
  { id: 3, name: 'technology', count: 67 },
  { id: 4, name: 'economy', count: 89 },
  { id: 5, name: 'education', count: 54 },
  { id: 6, name: 'infrastructure', count: 32 },
  { id: 7, name: 'health', count: 41 },
  { id: 8, name: 'climate', count: 29 },
  { id: 9, name: 'trade', count: 36 },
  { id: 10, name: 'governance', count: 52 }
];

export const writers = [
  {
    id: 1,
    name: 'Kwame Asante',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    bio: 'Senior Investigative Journalist',
    articlesCount: 47,
    totalViews: 1250000
  },
  {
    id: 2,
    name: 'Fatima Diallo',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    bio: 'Business & Economy Editor',
    articlesCount: 62,
    totalViews: 980000
  },
  {
    id: 3,
    name: 'Dr. Amara Okonkwo',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
    bio: 'Education Policy Analyst',
    articlesCount: 35,
    totalViews: 720000
  },
  {
    id: 4,
    name: 'Samuel Mensah',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    bio: 'Political Affairs Correspondent',
    articlesCount: 51,
    totalViews: 890000
  }
];

// For writer dashboard
export const writerArticles = [
  {
    id: 1,
    title: 'Investigation Reveals Massive Infrastructure Corruption',
    status: 'approved',
    submittedAt: '2026-02-20',
    publishedAt: '2026-02-27',
    views: 45230,
    revenue: 1250.00
  },
  {
    id: 2,
    title: 'Following the Money: Shell Companies in African Politics',
    status: 'pending',
    submittedAt: '2026-02-26',
    publishedAt: null,
    views: 0,
    revenue: 0
  },
  {
    id: 3,
    title: 'The Hidden Cost of Urban Development',
    status: 'needs-revision',
    submittedAt: '2026-02-22',
    publishedAt: null,
    views: 0,
    revenue: 0,
    revisionNotes: 'Please add more primary sources and fact-check the statistics in section 3.'
  },
  {
    id: 4,
    title: 'Draft: Mining Rights Investigation',
    status: 'draft',
    submittedAt: null,
    publishedAt: null,
    views: 0,
    revenue: 0
  }
];

// For admin dashboard
export const pendingArticles = [
  {
    id: 101,
    title: 'Electoral Violence Patterns in the Sahel Region',
    author: 'Kofi Mensah',
    submittedAt: '2026-02-27',
    category: 'Politics',
    references: 8,
    flagged: false
  },
  {
    id: 102,
    title: 'The Rise of Mobile Banking in Rural Communities',
    author: 'Aisha Bello',
    submittedAt: '2026-02-26',
    category: 'Business & Economy',
    references: 5,
    flagged: false
  },
  {
    id: 103,
    title: 'Climate Migration and Urban Planning',
    author: 'Jean-Pierre Ndayisaba',
    submittedAt: '2026-02-25',
    category: 'Environment',
    references: 12,
    flagged: true,
    flagReason: 'Unverified statistical claims'
  }
];

export const adminStats = {
  totalArticles: 1247,
  pendingReview: 23,
  totalWriters: 89,
  monthlyViews: 4520000,
  monthlyRevenue: 125000,
  articlesThisMonth: 87
};
