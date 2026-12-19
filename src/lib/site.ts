export const SITE = {
  name: 'Titan Orthopedics',
  tagline: 'and Physical Therapy',
  description:
    'Titan Orthopedics and Physical Therapy in Memphis, TN: orthopedic surgery, sports medicine, ACL, knee and shoulder care, and physical therapy. Same-day walk-ins welcome.',
  phone: '(983) 226-3118',
  phoneHref: 'tel:+19832263118',
  phone2: '(901) 474-7558',
  phone2Href: 'tel:+19014747558',
  address: { street: '795 Ridge Lake Blvd, Suite 103', city: 'Memphis', state: 'TN', zip: '38120' },
  hours: 'Mon to Fri, 8:00 am to 5:00 pm',
  mapEmbed:
    'https://www.google.com/maps?q=795+Ridge+Lake+Blvd+Suite+103+Memphis+TN+38120&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=795+Ridge+Lake+Blvd+Suite+103+Memphis+TN+38120',
  videoId: 'dF6GF2oU3RQ', // YouTube video used on the live site
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about' },
    { label: 'Providers', href: '/#providers' },
    {
      label: 'Services',
      href: '/#services',
      children: [
        { label: 'Shoulder Pain', href: '/#services' },
        { label: 'Knee Pain', href: '/#services' },
        { label: 'Sports Medicine', href: '/#services' },
        { label: 'ACL Injuries', href: '/#services' },
        { label: 'Arthritis', href: '/#services' },
        { label: 'Minimally Invasive Surgery', href: '/#services' },
      ],
    },
    { label: 'Testimonials', href: '/#testimonials' },
    { label: 'Blog', href: '/#blog' },
    { label: 'Contact', href: '/#contact' },
  ],
};
