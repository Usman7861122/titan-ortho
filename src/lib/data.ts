// Content for the homepage. Image paths under /images/stock are slots for licensed Shutterstock photos.

export const heroSlides = [
  {
    // Shutterstock brief: group of athletes training outdoors, wide, energetic
    image: '/images/stock/hero-1.jpg',
    eyebrow: 'Orthopedics & Physical Therapy · Memphis, TN',
    title: 'Move Without Limits.',
    text: 'Expert orthopedic and physical therapy care for Memphis athletes and active adults.',
  },
  {
    // Shutterstock brief: older couple jogging together, warm light
    image: '/images/stock/hero-2.jpg',
    eyebrow: 'Joint Health & Arthritis Care',
    title: 'Stay Active at Every Age.',
    text: 'Keep jogging, hiking and playing with the people you love, with care that keeps your joints moving.',
  },
  {
    // Shutterstock brief: athlete mid-sprint or cycling, dynamic
    image: '/images/stock/hero-3.jpg',
    eyebrow: 'Sports Medicine',
    title: 'Back in the Game, Stronger.',
    text: 'From ACL injuries to athletic strains, we get you healed and performing at your best.',
  },
];

export const services = [
  {
    slug: 'shoulder-pain',
    title: 'Shoulder Pain',
    icon: 'Activity',
    image: '/images/stock/service-shoulder.jpg',
    text: 'Rotator cuff tears, impingement and instability, diagnosed precisely and treated to restore full motion.',
  },
  {
    slug: 'knee-pain',
    title: 'Knee Pain',
    icon: 'Footprints',
    image: '/images/stock/service-knee.jpg',
    text: 'Meniscus tears, cartilage wear and sudden pops or swelling: get answers and a clear plan.',
  },
  {
    slug: 'sports-medicine',
    title: 'Sports Medicine',
    icon: 'Trophy',
    image: '/images/stock/service-sports.jpg',
    text: 'Care built around performance, from weekend runners to varsity athletes, including sports clearance.',
  },
  {
    slug: 'acl-injuries',
    title: 'ACL Injuries',
    icon: 'Zap',
    image: '/images/stock/service-acl.jpg',
    text: 'Specialist evaluation, reconstruction and structured rehab to help you return to cutting and jumping sports.',
  },
  {
    slug: 'arthritis',
    title: 'Arthritis',
    icon: 'Hand',
    image: '/images/stock/service-arthritis.jpg',
    text: 'Reduce pain and stiffness with personalized, evidence-based treatment so you can keep doing what you love.',
  },
  {
    slug: 'minimally-invasive-surgery',
    title: 'Minimally Invasive Surgery',
    icon: 'Stethoscope',
    image: '/images/stock/service-surgery.jpg',
    text: 'Arthroscopic techniques with smaller incisions, less pain and a faster path back to your routine.',
  },
];

export const moreServices = [
  'Athletic Injuries',
  "Workers' Compensation",
  'Foot & Ankle',
  'Orthopedic Fractures',
  'Arthroscopy',
  'Physical Therapy',
];

export const providers = [
  {
    slug: 'john-lochemes-md',
    name: 'John Lochemes, MD',
    role: 'Orthopedic Surgery',
    image: '/images/providers/john-lochemes.png',
    excerpt:
      'Founder of Titan Orthopedics in 2016, Dr. Lochemes brings more than 30 years of experience, beginning in foot and ankle care, to every patient he treats.',
  },
  {
    slug: 'michael-mitchell-pa-c',
    name: 'Michael Mitchell, PA-C',
    role: 'Physician Assistant',
    image: '/images/providers/michael-mitchell.png',
    excerpt:
      'Works alongside Dr. Lochemes to evaluate, diagnose and guide patients through treatment, from first visit to full recovery.',
  },
  {
    slug: 'chris-m-valas-pt-dpt',
    name: 'Chris M. Valas, PT, DPT',
    role: 'Physical Therapy',
    image: '/images/providers/chris-valas.jpg',
    excerpt:
      'Leads hands-on, personalized rehabilitation that rebuilds strength, movement and confidence after injury or surgery.',
  },
];

// NOTE: written from the themes of the live site's patient reviews. Replace with exact approved quotes before launch.
export const testimonials = [
  { name: 'Ardie J.', text: 'Dr. Lochemes was thorough and took the time to explain everything. I always knew what was happening and why.' },
  { name: 'Terry W.', text: 'A really good experience from check-in to checkout. The whole team is friendly and professional.' },
  { name: 'Sharon M.', text: 'After my rotator cuff repair I regained my full range of motion. I could not be happier with the care I received.' },
  { name: 'Sylvia H.', text: 'I have been a patient for years. Informative, caring and always on top of my treatment.' },
  { name: 'Darryl B.', text: 'Knowledgeable doctor and a kind, helpful staff. They make you feel looked after.' },
  { name: 'Jeff J.', text: 'Clear answers, a plan that worked and a team that treats you like a person, not a number.' },
];

export const insurers = [
  { name: 'Aetna', src: '/images/insurance/aetna.png' },
  { name: 'Blue Cross Blue Shield', src: '/images/insurance/bcbs.png' },
  { name: 'Cigna Healthcare', src: '/images/insurance/cigna.png' },
  { name: 'Coventry Health Care', src: '/images/insurance/coventry.png' },
  { name: 'First Health', src: '/images/insurance/first-health.png' },
  { name: 'Guardian', src: '/images/insurance/guardian.png' },
  { name: 'MultiPlan', src: '/images/insurance/multiplan.png' },
  { name: 'UnitedHealthcare', src: '/images/insurance/united-healthcare.png' },
  { name: 'Humana', src: '/images/insurance/humana.png' },
];

export const posts = [
  { slug: 'sharp-shoulder-pain-lifting-arm-overhead', category: 'Shoulder', image: '/images/stock/blog-1.jpg', title: 'Sharp Shoulder Pain When Lifting Your Arm Above Your Head: Causes & Expert Treatment in East Memphis' },
  { slug: 'knee-pop-during-basketball-memphis', category: 'Knee', image: '/images/stock/blog-2.jpg', title: 'Why Did My Knee Pop During Basketball in Memphis? Expert Diagnosis & Treatment' },
  { slug: 'high-school-football-sports-clearance-memphis', category: 'Sports Medicine', image: '/images/stock/blog-3.jpg', title: "Sports Injury Clearance for High School Football in Memphis: A Parent's Complete Guide" },
  { slug: 'acl-reconstruction-specialist-germantown-tn', category: 'ACL', image: '/images/stock/blog-4.jpg', title: 'Seeking an ACL Reconstruction Specialist Near Germantown, TN? What Active Adults and Athletes Must Know' },
];
