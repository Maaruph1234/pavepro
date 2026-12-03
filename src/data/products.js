/*
  Product catalogue.
  Descriptions are general and factual. Do not add grades, sizes, prices or
  availability here until PavePro confirms them.

  Images: each entry lists `images` in order of preference; the site shows the
  first one that loads, and a neutral panel if none do.
  The current photos are interim free-licence stock (Unsplash Licence).
  To use PavePro's own photos, save them in /public/images/products/ and put
  the path first, e.g. images: ["/images/products/asphalt.jpg"]
*/

// Interim photos from Unsplash (Unsplash Licence, free for commercial use).
// Credits are listed in README.md.
const unsplash = (photoId, width = 1200) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=70`;

export const products = [
  {
    id: "asphalt",
    name: "Asphalt",
    summary:
      "Asphalt for road surfacing, driveways, car parks and paved areas.",
    description:
      "Supplied for road construction and paving works where a durable, smooth wearing surface is required. Talk to us about your project and we will advise on supply arrangements.",
    images: [unsplash("photo-1565775501514-4db91a79ee67", 900)],
    alt: "Long asphalt road stretching to the horizon",
  },
  {
    id: "gravel",
    name: "Gravel",
    summary:
      "Gravel for concrete production, drainage, foundations and sub-base layers.",
    description:
      "A versatile material used across building and civil works, from concrete mixes to drainage and ground preparation.",
    images: [unsplash("photo-1631407251568-1d7d46fefe08", 900)],
    alt: "Close view of grey and black crushed stone",
  },
  {
    id: "stone-dust",
    name: "Stone Dust",
    summary:
      "Fine crushed stone material for bedding, levelling and block production.",
    description:
      "Commonly used as a bedding layer for paving stones, for levelling, and in the production of blocks and other concrete products.",
    images: [unsplash("photo-1716723907190-3a4eaa326447", 900)],
    alt: "Fine grey stone and soil material",
  },
  {
    id: "sand",
    name: "Sand",
    summary:
      "Sand for block making, plastering, concrete and general construction.",
    description:
      "An everyday essential on construction sites, used in concrete, mortar, plastering and block making.",
    images: [unsplash("photo-1520194985766-275df5880746", 900)],
    alt: "Close view of construction sand",
  },
  {
    id: "aggregates",
    name: "Aggregates",
    summary:
      "Crushed stone aggregates for concrete, road base and infrastructure works.",
    description:
      "Aggregates form the backbone of concrete, road bases and large infrastructure projects. Tell us what your project requires and we will respond with supply options.",
    images: [unsplash("photo-1660760498455-2af64abf0713", 900)],
    alt: "Pile of crushed stone aggregates",
  },
];

export const heroImages = [unsplash("photo-1580901368813-93220b510345", 2000)];

export const aboutImages = [unsplash("photo-1719411606465-5143b163b608", 1200)];

export const ctaImages = [unsplash("photo-1560872531-552417aded86", 1800)];
