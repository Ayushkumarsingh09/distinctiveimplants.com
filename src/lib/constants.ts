export const SITE = {
  name: "Distinctive Dental Implants",
  tagline: "Restore Your Smile. Reclaim Your Confidence.",
  phone: "608-621-7029",
  phoneHref: "tel:+16086217029",
  fax: "608-740-4909",
  email: "info@distinctiveimplants.com",
  address: {
    street: "8333 Greenway Blvd, Suite 190",
    city: "Middleton",
    state: "WI",
    zip: "53562",
    full: "8333 Greenway Blvd, Suite 190, Middleton, Wisconsin 53562",
  },
  hours: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "9am – 6pm" },
    { day: "Wednesday", hours: "10am – 7pm" },
    { day: "Thursday", hours: "7am – 4pm" },
    { day: "Friday", hours: "7am – 3pm" },
    { day: "Saturday", hours: "By Appointment" },
    { day: "Sunday", hours: "By Appointment" },
  ],
  social: {
    facebook: "https://www.facebook.com/distinctiveimplants",
    instagram: "https://www.instagram.com/distinctiveimplants",
  },
  bookingUrl: "https://www.distinctiveimplants.com/contact",
  implantPrice: 3995,
} as const;

export const NAV_LINKS = [
  { label: "Transformations", href: "#transformations" },
  { label: "Dr. April", href: "#doctor" },
  { label: "Implant Journey", href: "#journey" },
  { label: "Solutions", href: "#solutions" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_DIFFERENTIATORS = [
  "Free Consultations",
  "Dental Implants",
  "IV Sedation",
  "Facial Aesthetics",
  "Same-Day Crowns",
] as const;

export const WHY_CHOOSE = [
  {
    title: "Implant Expertise",
    description:
      "Led by Dr. April Tressler, Associate Fellow of the American Academy of Implant Dentistry — advanced training in implant mastery and surgical excellence.",
    icon: "award",
  },
  {
    title: "Comfort & Sedation",
    description:
      "IV moderate sedation and nitrous oxide for a fear-free experience. Your comfort is designed into every visit.",
    icon: "heart",
  },
  {
    title: "Transparent Care",
    description:
      "Clear treatment plans, upfront cost discussions, membership options, and flexible payment plans — no surprises.",
    icon: "shield",
  },
  {
    title: "Personal Relationships",
    description:
      "A hand-picked team dedicated to your well-being. Flexible scheduling including early mornings and late evenings.",
    icon: "users",
  },
] as const;

export const IMPLANT_STEPS = [
  {
    step: 1,
    title: "Digital Smile Design",
    description:
      "Advanced digital modeling creates your customized treatment plan with a preview of your final smile before treatment begins.",
  },
  {
    step: 2,
    title: "Implant Surgery",
    description:
      "Precise implant placement under local anesthetic with your choice of IV sedation, conscious sedation, or nitrous oxide.",
  },
  {
    step: 3,
    title: "Healing & Recovery",
    description:
      "Approximately 12 weeks for integration, with temporary solutions so you never have gaps in your smile.",
  },
  {
    step: 4,
    title: "Final Smile Transformation",
    description:
      "Custom abutment and crown designed for a natural, confident smile that restores full function.",
  },
] as const;

export const SOLUTIONS = [
  {
    title: "Replace One Missing Tooth",
    outcome: "A permanent, natural-looking solution that protects your jawbone and adjacent teeth.",
    imageKey: "implant" as const,
  },
  {
    title: "Restore Multiple Missing Teeth",
    outcome: "Implant-supported bridges that restore chewing ability without compromising healthy teeth.",
    imageKey: "office1" as const,
  },
  {
    title: "Full Smile Reconstruction",
    outcome: "Complete smile rehabilitation with implant technology designed around your unique anatomy.",
    imageKey: "hero" as const,
  },
  {
    title: "Implant-Supported Dentures",
    outcome: "Snap-in stability without messy adhesives — eat, laugh, and live with confidence.",
    imageKey: "office2" as const,
  },
  {
    title: "Smile Rehabilitation",
    outcome: "Comprehensive restoration addressing function, aesthetics, and long-term oral health.",
    imageKey: "drAprilAlt" as const,
  },
  {
    title: "Long-Term Confidence",
    outcome: "An investment in your quality of life — lasting results that look and feel completely natural.",
    imageKey: "office3" as const,
  },
] as const;

export const TEAM = [
  {
    name: "Dr. April Tressler",
    role: "DDS, AFAAID — Owner & Implant Specialist",
    bio: "West Point graduate, University of Iowa College of Dentistry, Associate Fellow AAID. Implant mastery through the Maxicourse and advanced surgical residency in NYC.",
    featured: true,
    imageKey: "drApril" as const,
  },
  {
    name: "Marcus",
    role: "Director of Office Development",
    bio: "12 years in dentistry. Insurance specialist and patient coordinator who makes your treatment plan clear and affordable.",
    imageKey: "marcus" as const,
  },
  {
    name: "Campbell",
    role: "Dental Assistant & Certified Phlebotomist",
    bio: "Dr. April's dedicated assistant and phlebotomist. A founding member passionate about patient comfort.",
    imageKey: "campbell" as const,
  },
  {
    name: "Amanda",
    role: "Lab Technician",
    bio: "Behind-the-scenes expert who brings your custom restorations to life with precision craftsmanship.",
    imageKey: "amanda" as const,
  },
  {
    name: "Christy",
    role: "Dental Hygienist",
    bio: "Over a decade of experience helping patients achieve healthy, confident smiles in a welcoming environment.",
    imageKey: "christy" as const,
  },
  {
    name: "Yolanda",
    role: "Spanish Language Translator",
    bio: "Ensuring every Spanish-speaking patient feels clear, comfortable, and truly understood.",
    imageKey: "yolanda" as const,
  },
  {
    name: "Alexa",
    role: "Spanish Language Translator",
    bio: "Building trust through clear communication so every patient feels heard and informed.",
    imageKey: "alexa" as const,
  },
] as const;

export const PATIENT_STORIES = [
  {
    quote:
      "From the moment I arrived I felt welcomed by warm, friendly staff. My cleaning and exam were thorough and comfortable. I left feeling well cared for and confident in my treatment plan.",
    author: "LP",
    outcome: "Confidence Restored",
    rating: 5,
  },
  {
    quote:
      "Dr. April explained every step of my implant journey. The sedation made the procedure completely comfortable. I can eat and smile without worry now.",
    author: "Patient Review",
    outcome: "Life-Changing Results",
    rating: 5,
  },
  {
    quote:
      "The team made financing simple and transparent. Marcus walked me through every option. This practice truly cares about their patients.",
    author: "Patient Review",
    outcome: "Better Quality of Life",
    rating: 5,
  },
] as const;

export const NEW_PATIENT_STEPS = [
  { step: 1, title: "Schedule Consultation", description: "Free consultation with complimentary X-rays and second opinions." },
  { step: 2, title: "Meet Dr. April", description: "Comprehensive evaluation with a personalized treatment plan." },
  { step: 3, title: "Digital Smile Design", description: "Preview your future smile with advanced digital technology." },
  { step: 4, title: "Treatment", description: "Comfortable implant surgery with sedation options tailored to you." },
  { step: 5, title: "Smile Transformation", description: "Your final restoration — natural, functional, and confidence-boosting." },
] as const;

export const DR_APRIL_CREDENTIALS = {
  education: [
    "United States Military Academy — West Point",
    "University of Iowa College of Dentistry",
  ],
  affiliations: [
    "Associate Fellow, American Academy of Implant Dentistry",
    "American Academy of Facial Cosmetics",
    "Wisconsin Dental Association",
    "American Dental Association",
    "Woman in Dentistry — Dane County",
  ],
} as const;
