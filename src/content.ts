// Content Configuration for Faraz Khan, Advocate (FRK Legals)

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Practice Areas', id: 'practice-areas' },
  { label: 'Case Results', id: 'case-results' },
  { label: 'Contact', id: 'contact' },
];

export const HOME_CONTENT = {
  heroEyebrow: 'SUPREME COURT OF INDIA · PRACTISING ADVOCATE',
  heroTitle: 'Faraz Khan',
  heroSubtitle: 'Founder of FRK Legals — Specialising in constitutional law and all types of criminal matters, with particular expertise in money laundering (PMLA) and anti-corruption cases.',
  introEyebrow: 'SINCE 2020',
  introHeading: 'Rigorous, prepared advocacy before the Supreme Court of India.',
  introParagraph: 'Faraz Khan is an Advocate practising in the Supreme Court of India, specialising in constitutional and criminal matters. His practice includes comprehensive defense and representation in all types of criminal cases, with special expertise in complex financial crimes, money laundering (PMLA), and anti-corruption proceedings.',
};

export const CONTACT_INFO = {
  phone: '+91 99586 37824',
  phoneRaw: '919958637824',
  whatsappUrl: 'https://wa.me/919958637824?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20consultation.',
  linkedinUrl: 'https://www.linkedin.com/in/farazkhanadvocate',
  location: 'New Delhi, India',
  availability: 'For consultations, please call or message on WhatsApp.',
};

export const TICKER_CITATIONS = [
  'STATE v. ABBAS',
  'FARAZ KHAN v. SI MANOJ TOMAR',
  'KHALIL v. ELECTRICITY BOARD',
  'STATE v. JUYAL SIDDIQUI',
  'FARAZ KHAN v. MUNICIPAL CORPORATION OF DELHI',
  'STATE v. ARIF & OTHERS',
];

export interface PracticeArea {
  id: number;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 1,
    title: 'Constitutional Law',
    shortDesc: 'Writ petitions and constitutional matters brought against public and statutory authorities.',
    longDesc: 'Writ petitions and constitutional matters brought against public and statutory authorities, including matters concerning municipal corporations and public utility boards.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Criminal Trials',
    shortDesc: 'Defence and trial representation across serious criminal matters under IPC and special laws.',
    longDesc: 'Defence and trial representation across serious criminal matters, including offences under the Indian Penal Code (IPC) and allied criminal statutes.',
    image: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Public Interest Litigation (PIL)',
    shortDesc: 'Petitions brought in the public interest for civic safety, order, and accountability.',
    longDesc: 'Petitions brought in the public interest, including matters concerning public safety, civic order, and municipal accountability.',
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Money Laundering (PMLA)',
    shortDesc: 'Representation and defense in proceedings under the Prevention of Money Laundering Act.',
    longDesc: 'Representation in complex matters under the Prevention of Money Laundering Act, including proceedings before adjudicating authorities and appellate tribunals.',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Prevention of Corruption',
    shortDesc: 'Representation in matters under anti-corruption statutes involving public officials.',
    longDesc: 'Matters under prevention of corruption statutes, including proceedings involving public officials and corporate entities.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'White-Collar Crime',
    shortDesc: 'Defense and representation in financial crime and corporate compliance matters.',
    longDesc: 'Representation in financial crime, corporate offences, compliance, and regulatory enforcement matters.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
  },
];

export interface CaseResult {
  citation: string;
  category: string;
  note: string;
}

export const CASE_RESULTS: CaseResult[] = [
  { citation: 'State v. Abbas', category: 'Criminal', note: 'Criminal trial matter' },
  { citation: 'State v. Juyal Siddiqui', category: 'Criminal', note: 'Criminal trial matter' },
  { citation: 'State v. Arif & Others', category: 'Criminal', note: 'Criminal trial matter (dacoity)' },
  { citation: 'Faraz Khan v. SI Manoj Tomar', category: 'Constitutional', note: 'Writ matter' },
  { citation: 'Khalil v. Electricity Board', category: 'Constitutional', note: 'Writ petition against statutory authority' },
  { citation: 'Faraz Khan v. Municipal Corporation of Delhi', category: 'Constitutional / PIL', note: 'Matter concerning stray cattle management' },
  { citation: 'Faraz Khan v. Municipal Corporation of Delhi', category: 'Constitutional / PIL', note: 'Matter concerning illegal animal-skin processing' },
  { citation: 'Various Public Interest Litigations', category: 'PIL', note: 'Multiple PILs — relief secured' },
];

export const ABOUT_CONTENT = {
  tagline: 'ABOUT COUNSEL',
  heading: 'Faraz Khan',
  photoPlaceholder: '/founder1.jpg',
  bio1: 'Faraz Khan is a practicing Advocate before the Supreme Court of India and the Founder of FRK Legals. Specializing in constitutional and criminal matters, his practice focuses on representing clients in complex trial advocacy, writ petitions before public authorities, money laundering, and anti-corruption cases.',
  bio2: 'His areas of depth include constitutional law and all types of criminal matters, with a further specialisation in prevention of money laundering (PMLA) cases, anti-corruption proceedings, and corporate financial crime.',
  mission: 'To give legal relief.',
  vision: 'To continue building a constitutional and criminal law practice grounded in thorough preparation and considered argument — securing relief for clients across writ petitions, criminal trials, and public interest litigations, and extending that same rigour into complex financial crime, money laundering, and corruption matters.',
  qualifications: [
    { degree: 'Master of Laws (LL.M.)', institution: 'University of Kashmir' },
    { degree: 'Bachelor of Laws (LL.B.)', institution: 'Rohilkhand University' },
    { degree: 'Bachelor of Journalism and Mass Communication (BJMC)', institution: 'Jamia Millia Islamia' },
  ],
  footerCaption: 'PRACTISING SINCE 2020 · SUPREME COURT OF INDIA',
};
