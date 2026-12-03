/*
  Central company information.
  Anything marked `placeholder: true` or wrapped in [square brackets] is
  waiting for real information from PavePro. Replace it here and it updates
  across the website and the chatbot.
*/

const phoneDisplay = "+234 811 426 7914";
const phoneE164 = "+2348114267914";
const whatsappNumber = "2348114267914"; // wa.me format: country code, no "+" or spaces

export const company = {
  name: "PavePro",
  tagline: "Building Foundations. Supplying Progress.",
  shortDescription:
    "PavePro supplies construction and quarry materials, including asphalt, gravel, stone dust, sand and aggregates, for building, road and infrastructure projects.",

  /*
    Official logo files. Save them in /public/logo/ and set the paths, e.g.
      light: "/logo/pavepro-logo.svg"        (used on white backgrounds)
      dark:  "/logo/pavepro-logo-white.svg"  (used on dark backgrounds)
    If dark is left empty, the light version is used everywhere.
    While both are empty, the company name is shown as plain text.
  */
  logo: {
    light: "/logo/pavepro-logo.webp",
    dark: "",
  },

  contact: {
    email: "info@pavepro.com.ng",
    phoneDisplay,
    phoneE164,
    whatsappNumber,
    // Placeholders until supplied
    address: "Off Gbazango Road Extension, Kubwa 901101, Abuja, FCT",
    hours: "8am to 6pm daily, Monday to Sunday",
    // Used for the map on the Contact page and the "Get directions" link
    mapQuery: "Gbazango Road Extension, Kubwa, Abuja, FCT, Nigeria",
  },

  // Social links: leave url empty until supplied. Empty links are shown as
  // "coming soon" and are not clickable.
  social: [
    { name: "TikTok", url: "https://www.tiktok.com/@pavepromaterials" },
    { name: "Facebook", url: "" },
    { name: "Instagram", url: "" },
    { name: "LinkedIn", url: "" },
    { name: "X", url: "" },
  ],

  about: {
    heading: "A dependable source of construction materials",
    paragraphs: [
      "PavePro is a supplier of construction and quarry materials. We provide asphalt, gravel, stone dust, sand and aggregates to contractors, developers and individual builders.",
      "Our focus is simple: supply materials of the right quality, communicate clearly, and deliver on the arrangements we agree with each customer so your project keeps moving.",
    ],
    // Editable placeholder blocks. Replace with verified facts when available.
    placeholders: [
      { label: "Location", value: "Kubwa, Abuja (FCT)" },
      { label: "Supply coverage", value: "FCT and all over Nigeria" },
    ],
  },
};

export const links = {
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.contact.mapQuery)}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(company.contact.mapQuery)}&z=15&output=embed`,
  email: `mailto:${company.contact.email}`,
  phone: `tel:${phoneE164}`,
  whatsapp: (message = "Hello PavePro, I would like to make an enquiry.") =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
};

// `short` is the label used on small phones so the pill fits on one line
export const navItems = [
  { label: "Home", short: "Home", to: "/" },
  { label: "About Us", short: "About", to: "/#about" },
  { label: "Products", short: "Products", to: "/products" },
  { label: "Our Updates", short: "Updates", to: "/updates" },
  { label: "Contact", short: "Contact", to: "/contact" },
];
