export const site = {
  name: "G2 Business & Auto Insurance",
  legalName: "Guide 2 Business & Auto Insurance Services LLC",
  url: "https://www.g2-insurance.com",
  title: "Business & Auto Insurance in Ontario, CA | G2 Insurance",
  description:
    "G2 Business & Auto Insurance is an independent broker in Ontario, CA. Compare commercial, auto, property, and workers' comp coverage from multiple carriers.",
  phone: {
    display: "(909) 493-3220",
    href: "tel:+19094933220",
  },
  email: "veronica@getg2insurance.com",
  address: {
    street: "3350 Shelby St, Ste 200",
    city: "Ontario",
    region: "CA",
    regionName: "California",
    postalCode: "91764",
    country: "US",
    line: "3350 Shelby St, Ste 200, Ontario, CA 91764",
  },
  geo: {
    latitude: 34.069618,
    longitude: -117.578527,
  },
  license: "0K53440",
  licenseLabel: "CA License #0K53440",
  hours: {
    label: "Monday–Friday, 9:00 AM–6:00 PM",
    opens: "09:00",
    closes: "18:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  mapsUrl: "https://maps.app.goo.gl/qdF7TKZrKGaw6dqG6",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d206.56224702158576!2d-117.57852742718241!3d34.06961801767697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c335a0d776616f%3A0xc8b866bfc4088f5c!2s3350%20Shelby%20St%20%23200%2C%20Ontario%2C%20CA%2091764!5e0!3m2!1sen!2sus!4v1729128388087!5m2!1sen!2sus",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=G2%20Business%20%26%20Auto%20Insurance%203350%20Shelby%20St%20Ontario%20CA%2091764",
  nav: [
    { href: "/coverage", label: "Coverage" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  serviceAreas: [
    "Ontario",
    "Rancho Cucamonga",
    "Fontana",
    "Chino",
    "Chino Hills",
    "Upland",
    "Montclair",
    "Claremont",
    "Pomona",
    "Riverside",
    "Eastvale",
    "Jurupa Valley",
    "San Bernardino",
    "Rialto",
  ],
} as const;

export const assurancePoints = [
  {
    title: "Independent & local",
    description: "Based in Ontario, California — you work with a broker, not a call center.",
  },
  {
    title: "Multiple carriers",
    description: "We compare options from several insurance companies to fit your operation and budget.",
  },
  {
    title: "Plain-English guidance",
    description: "We explain limits, deductibles, and exclusions before you sign anything.",
  },
  {
    title: "Support after the sale",
    description: "Certificates of insurance, renewals, and help when you need to file a claim.",
  },
] as const;

export const reviews = [
  {
    quote:
      "Recently we decided to start in the transportation industry. G2 accompanied us step by step and helped clarify all of our doubts. We worked with Miss Verónica — excellent.",
    name: "Alicia Joy M.",
    meta: "Google review",
  },
  {
    quote:
      "Needed a surety bond for my DMV registration business. I called around, but Veronica was on top of it — within 2 hours I was approved for my bond. No hassle whatsoever. I really appreciate how fast and reliable she was.",
    name: "Gabriela Alvarado",
    meta: "Google review",
  },
  {
    quote:
      "Veronica is great. She is very professional and knowledgeable, and quick to reply by phone or email. She takes care of you even after the policy has been set. I would definitely recommend her to anyone.",
    name: "Taro Transport",
    meta: "Google review",
  },
] as const;

export const homeFaqs = [
  {
    question: "How do I get a quote from G2?",
    answer:
      "Call (909) 493-3220 or send the quote form on this page. Tell us what your business does, what you own or drive, and any coverage a landlord, client, or lender requires. We'll follow up for the details we need and shop options for you.",
  },
  {
    question: "Do you only write commercial insurance?",
    answer:
      "Commercial coverage is our focus, and we also help clients with personal lines. If you need personal auto, home, or renters coverage, call us and we'll let you know what we can do.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We're based in Ontario, California and work with businesses across the Inland Empire, including Rancho Cucamonga, Fontana, Chino, Riverside, and San Bernardino. Most of the process can be handled by phone or email, and you're welcome to visit our office by appointment.",
  },
  {
    question: "How much does business insurance cost?",
    answer:
      "It depends on your operations, payroll, vehicles, property values, claims history, and the limits you choose. We compare options from multiple carriers so you can weigh price against protection before you decide.",
  },
  {
    question: "Can you review the policy I already have?",
    answer:
      "Yes. We can review your current policy at renewal or sooner, point out possible gaps or unnecessary coverage, and see whether another carrier offers a better fit. There's no obligation.",
  },
  {
    question: "What isn't covered by my policy?",
    answer:
      "Every policy has exclusions, limits, and conditions. We'll walk you through the ones that matter for your business — such as flood, earthquake, or work performed by subcontractors — and look for endorsements when you need broader protection.",
  },
] as const;
