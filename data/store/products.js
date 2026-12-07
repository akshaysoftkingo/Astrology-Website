import { collections } from "./categories";
import {
  bestsellers,
  featured,
  products as homeProducts,
  recommendations,
} from "./catalog";

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const DEFAULT_GALLERIES = {
  rudraksha: [
    "/images/feature-p1.svg",
    "/images/feature-p2.svg",
    "/images/shop-categories-1.svg",
    "/images/best-p1.svg",
  ],
  gemstones: [
    "/images/shop-categories-2.svg",
    "/images/remedies-1.svg",
    "/images/remedies-4.svg",
    "/images/best-p3.svg",
  ],
  yantras: [
    "/images/feature-p4.svg",
    "/images/shop-categories-3.svg",
    "/images/remedies-3.svg",
    "/images/best-p4.svg",
  ],
  "pooja-samagri": [
    "/images/shop-categories-4.svg",
    "/images/best-p3.svg",
    "/images/best-p4.svg",
    "/images/recommend-p2.svg",
  ],
  "gemstone-jewellery": [
    "/images/shop-categories-5.svg",
    "/images/recommend-p4.svg",
    "/images/best-p1.svg",
    "/images/best-p2.svg",
  ],
  "spiritual-accessories": [
    "/images/shop-categories-6.svg",
    "/images/best-p4.svg",
    "/images/recommend-p2.svg",
    "/images/feature-p4.svg",
  ],
};

const CATEGORY_PRESETS = {
  rudraksha: {
    eyebrow: "VEDIC RUDRAKSHA",
    optionLabel: "Select Mounting Option",
    options: [
      { label: "Single Bead", priceDelta: 0 },
      { label: "Rudraksha Mala", priceDelta: 350 },
      { label: "Bracelet", priceDelta: -150 },
    ],
    rulingPlanet: "Jupiter (Brihaspati) / Lord Shiva",
    mantra: "Om Hreem Namah",
    wearDay: "Monday or Thursday morning after bath",
    material: "Authentic Natural Rudraksha Seed",
    benefits: [
      "Calms the nervous system and brings deep emotional stability.",
      "Enhances awareness, intellect, and spiritual understanding.",
      "Removes negative energies and balances planetary influences.",
    ],
    reviewTitlePrefix: "Authentic bead with lab certificate",
    reviews: [
      {
        headline: "Genuine quality and lab certificate included!",
        body: "The bead arrived well-packaged in a sacred pouch with the lab certificate. The grain and lines are deeply defined. I can feel the calm energy immediately upon wearing it.",
        author: "Rajesh Sharma",
        date: "2 days ago",
      },
      {
        headline: "Excellent packaging and quick shipping",
        body: "Ordered this for my daily meditation practice. AstroMul delivered it within 3 days to Mumbai. The energization ritual note was a wonderful touch. Highly recommended.",
        author: "Priya Menon",
        date: "1 week ago",
      },
      {
        headline: "Pure Nepali bead, perfect size",
        body: "Very authentic feel. Sizing is just right. Customer support was extremely helpful in answering my questions regarding proper wearing rituals.",
        author: "Vikramaditya Roy",
        date: "2 weeks ago",
      },
    ],
  },
  gemstones: {
    eyebrow: "CERTIFIED RASHI RATNA",
    optionLabel: "Select Ratti / Weight",
    options: [
      { label: "3.25 Ratti", priceDelta: 0 },
      { label: "4.25 Ratti", priceDelta: 2500 },
      { label: "5.25 Ratti", priceDelta: 5200 },
    ],
    rulingPlanet: "Vedic Navagraha Alignment",
    mantra: "Chant prescribed planetary Beej Mantra 108 times",
    wearDay: "Auspicious Muhurat as per Horoscope",
    material: "100% Natural Untreated Gemstone",
    benefits: [
      "Strengthens favorable planetary placements in your Janam Kundli.",
      "Supports mental clarity, career momentum, and decision-making.",
      "Individually lab-tested for natural origin and zero chemical treatment.",
    ],
    reviews: [
      {
        headline: "Verified gemology report & brilliant clarity",
        body: "Checked the certificate online and got it verified locally too. The natural lustre is remarkable and the astrologer guidance helped me choose the right weight.",
        author: "Ananya Deshmukh",
        date: "3 days ago",
      },
      {
        headline: "Genuine stone with tamper-proof seal",
        body: "Arrived sealed with the lab card and Vedic energization instructions. Packaging felt respectful and very secure.",
        author: "Siddharth Kulkarni",
        date: "1 week ago",
      },
      {
        headline: "Trusted source for Rashi Ratna",
        body: "After consulting an AstroMul Acharya, I ordered this stone. The quality and transparency in pricing are unmatched.",
        author: "Meera Nair",
        date: "3 weeks ago",
      },
    ],
  },
  yantras: {
    eyebrow: "ENERGIZED SACRED GEOMETRY",
    optionLabel: "Select Size & Finish",
    options: [
      { label: "3×3 Inch Plate", priceDelta: 0 },
      { label: "6×6 Inch Altar", priceDelta: 650 },
      { label: "Framed Vastu", priceDelta: 1100 },
    ],
    rulingPlanet: "Sacred Vastu & Planetary Harmony",
    mantra: "Om Shreem Hreem Shreem Mahalakshmyai Namah",
    wearDay: "Friday or Purnima morning in North-East corner",
    material: "Pure Heavy Gauge Sacred Metal / Crystal",
    benefits: [
      "Harmonizes home and workspace energy as per Vedic Vastu principles.",
      "Serves as a powerful focal point for daily dhyana and mantra japa.",
      "Precisely engraved sacred geometry consecrated by Vedic Acharyas.",
    ],
    reviews: [
      {
        headline: "Sharp engraving and heavy quality metal",
        body: "The geometry is crisp and accurate, unlike thin stamped plates. Looks serene in our home mandir.",
        author: "Karanveer Joshi",
        date: "4 days ago",
      },
      {
        headline: "Came with clear sthapana vidhi",
        body: "Loved the step-by-step placement guide and mantra card included inside the box. Very happy with the finish.",
        author: "Sunita Agarwal",
        date: "2 weeks ago",
      },
      {
        headline: "Peaceful addition to my office desk",
        body: "Delivered quickly in protective foam packaging. The craftsmanship is genuinely temple-grade.",
        author: "Nitin Malhotra",
        date: "1 month ago",
      },
    ],
  },
  "pooja-samagri": {
    eyebrow: "TEMPLE-GRADE RITUAL ESSENTIALS",
    optionLabel: "Select Pack / Edition",
    options: [
      { label: "Standard Edition", priceDelta: 0 },
      { label: "Family Ritual Pack", priceDelta: 450 },
      { label: "Temple Gift Box", priceDelta: 750 },
    ],
    rulingPlanet: "Sattvic Daily Archana & Havan",
    mantra: "Om Namo Bhagavate Vasudevaya",
    wearDay: "Daily morning & evening Sandhya Puja",
    material: "Pure Copper / Solid Brass / Natural Botanicals",
    benefits: [
      "Prepared strictly with pure, chemical-free, sattvic materials.",
      "Ideal for daily home mandir worship, Griha Pravesh, and festivals.",
      "Crafted by traditional artisans following canonical ritual standards.",
    ],
    reviews: [
      {
        headline: "Pure material and spotless finish",
        body: "Used this for our Griha Pravesh ceremony and everyone appreciated the quality. Nothing felt synthetic or rushed.",
        author: "Kavita Iyer",
        date: "2 days ago",
      },
      {
        headline: "Everything packed cleanly for puja",
        body: "Very convenient and authentic. Saves so much time searching for pure items locally.",
        author: "Harish Tiwari",
        date: "1 week ago",
      },
      {
        headline: "Heavy gauge and traditional look",
        body: "Exactly as shown in the photos. Great craftsmanship and thoughtful sacred packaging.",
        author: "Deepak Verma",
        date: "2 weeks ago",
      },
    ],
  },
  "gemstone-jewellery": {
    eyebrow: "925 SILVER SACRED JEWELLERY",
    optionLabel: "Select Wear Style",
    options: [
      { label: "Standard Fit", priceDelta: 0 },
      { label: "Adjustable Free Size", priceDelta: 200 },
      { label: "With 925 Silver Chain", priceDelta: 850 },
    ],
    rulingPlanet: "Daily Aura Shielding & Balance",
    mantra: "Om Namah Shivaya",
    wearDay: "Wear on auspicious morning after energization",
    material: "925 Hallmarked Sterling Silver & Natural Stone",
    benefits: [
      "Designed for comfortable all-day skin contact as per Vedic tradition.",
      "Crafted in hallmarked 925 sterling silver with natural stones.",
      "Pre-cleansed and energized before dispatch for immediate wear.",
    ],
    reviews: [
      {
        headline: "Elegant for daily office & spiritual wear",
        body: "The silver finish is subtle and classy, and the natural stone stays securely set. Very comfortable on the skin.",
        author: "Rohan Chatterjee",
        date: "5 days ago",
      },
      {
        headline: "Authentic hallmark and secure clasp",
        body: "Verified the 925 stamp and loved the velvet presentation box. Makes a thoughtful spiritual gift too.",
        author: "Sneha Kapoor",
        date: "1 week ago",
      },
      {
        headline: "Great craftsmanship for the price",
        body: "Fast delivery and courteous support when I asked about sizing. Will definitely order again.",
        author: "Arjun Bhatia",
        date: "3 weeks ago",
      },
    ],
  },
  "spiritual-accessories": {
    eyebrow: "SADHANA & MEDITATION TOOLS",
    optionLabel: "Select Variant",
    options: [
      { label: "Classic Craft", priceDelta: 0 },
      { label: "Blessed Edition", priceDelta: 250 },
      { label: "Gift Hamper", priceDelta: 550 },
    ],
    rulingPlanet: "Mindfulness, Japa & Inner Calm",
    mantra: "Om Shanti Shanti Shantih",
    wearDay: "Use daily during Brahma Muhurta or evening meditation",
    material: "Natural Wood / Handwoven Cotton / Solid Brass",
    benefits: [
      "Supports deeper focus during mantra japa and breathwork.",
      "Ethically crafted from natural, eco-friendly traditional materials.",
      "Durable heirloom build tailored for everyday spiritual practice.",
    ],
    reviews: [
      {
        headline: "Wonderful support for my morning japa",
        body: "The texture and weight feel grounding right away. Truly elevated my daily 20-minute routine.",
        author: "Lakshmi Rao",
        date: "3 days ago",
      },
      {
        headline: "Handcrafted feel and clean finish",
        body: "You can tell this was made carefully rather than mass-produced. Arrived well protected.",
        author: "Manish Pandey",
        date: "2 weeks ago",
      },
      {
        headline: "Peaceful & authentic",
        body: "Very pleased with both the quality and the delivery timeline. Recommended for anyone building a home altar.",
        author: "Shruti Sen",
        date: "3 weeks ago",
      },
    ],
  },
};

function parseCurrency(value) {
  const num = Number(String(value || "").replace(/\D/g, ""));
  return Number.isFinite(num) && num > 0 ? num : 1250;
}

export function formatINR(amount) {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}

function parseRatingString(
  ratingText,
  fallbackScore = "4.9",
  fallbackCount = 640,
) {
  if (!ratingText) {
    return { score: fallbackScore, count: fallbackCount };
  }
  const scoreMatch = String(ratingText).match(/(\d\.\d)/);
  const countMatch = String(ratingText).match(/\(([\d,]+)/);
  return {
    score: scoreMatch ? scoreMatch[1] : fallbackScore,
    count: countMatch ? Number(countMatch[1].replace(/,/g, "")) : fallbackCount,
  };
}

function buildRatingBreakdown(totalCount) {
  const five = Math.round(totalCount * 0.922);
  const four = Math.round(totalCount * 0.06);
  const three = Math.round(totalCount * 0.014);
  const two = Math.max(1, Math.round(totalCount * 0.002));
  const one = Math.max(0, totalCount - five - four - three - two);
  return [
    { stars: 5, count: five },
    { stars: 4, count: four },
    { stars: 3, count: three },
    { stars: 2, count: two },
    { stars: 1, count: one },
  ];
}

function buildGallery(primaryImage, categorySlug) {
  const defaults =
    DEFAULT_GALLERIES[categorySlug] || DEFAULT_GALLERIES.rudraksha;
  const list = [
    primaryImage,
    ...defaults.filter((img) => img !== primaryImage),
  ];
  return list.slice(0, 4);
}

function createProductRecord({
  title,
  description,
  price,
  oldPrice,
  image,
  badge,
  origin,
  stock = "In Stock",
  ratingText,
  categorySlug,
  index = 0,
}) {
  const collection = collections[categorySlug] || collections.rudraksha;
  const preset = CATEGORY_PRESETS[categorySlug] || CATEGORY_PRESETS.rudraksha;
  const slug = slugify(title);
  const numericPrice = parseCurrency(price);
  const numericOldPrice = oldPrice
    ? parseCurrency(oldPrice)
    : Math.round((numericPrice * 1.35) / 50) * 50;
  const discount = Math.max(
    5,
    Math.round((1 - numericPrice / numericOldPrice) * 100),
  );
  const { score, count } = parseRatingString(
    ratingText,
    ["4.9", "5.0", "4.8", "4.9", "4.9", "4.8", "5.0", "5.0", "4.7"][index % 9],
    [1420, 310, 540, 2150, 180, 215, 95, 64, 420][index % 9],
  );

  const quickSpecs =
    categorySlug === "rudraksha"
      ? [
          {
            label: "Mukhi",
            value: title.match(/\d+\s*Mukhi/i)?.[0]
              ? `${title.match(/\d+\s*Mukhi/i)[0]} (Sacred)`
              : "Authentic Sacred Bead",
          },
          { label: "Origin", value: `${origin || "Nepal"} (Authentic)` },
          { label: "Certification", value: "Lab Verified" },
        ]
      : categorySlug === "gemstones"
        ? [
            { label: "Origin", value: origin || "Natural Origin" },
            { label: "Treatment", value: "100% Unheated & Untreated" },
            { label: "Certification", value: "Gemological Lab Report" },
          ]
        : [
            { label: "Craft / Origin", value: origin || collection.origin },
            { label: "Consecration", value: "Vedic Mantra Energized" },
            { label: "Certification", value: "100% Authentic Quality" },
          ];

  return {
    slug,
    categorySlug,
    categoryName: collection.name,
    href: `/store/${categorySlug}/${slug}`,
    title,
    subtitle: description,
    description,
    price: formatINR(numericPrice),
    numericPrice,
    oldPrice: formatINR(numericOldPrice),
    numericOldPrice,
    discount,
    image,
    gallery: buildGallery(image, categorySlug),
    badge: badge || "CERTIFIED",
    origin: origin || collection.origin,
    stock,
    rating: score,
    reviewCount: count,
    eyebrow: preset.eyebrow,
    optionLabel: preset.optionLabel,
    options: preset.options,
    quickSpecs,
    descriptionSection: {
      heading: `Divine Grace of ${title}`,
      paragraphs: [
        `${title} is carefully sourced and prepared following traditional Vedic standards. ${description}`,
        `Each piece undergoes authentic quality screening and sacred Pran Pratishtha energization by experienced Varanasi Acharyas before dispatch so it arrives ready for your spiritual practice.`,
      ],
      highlights: preset.benefits,
      featureImage: buildGallery(image, categorySlug)[1] || image,
    },
    specifications: [
      { label: "Product Name", value: title },
      { label: "Category", value: collection.name },
      { label: "Material / Composition", value: preset.material },
      {
        label: "Origin & Grade",
        value: `${origin || collection.origin} · Grade A+`,
      },
      { label: "Ruling Deity / Planet", value: preset.rulingPlanet },
      { label: "Energization", value: "Vedic Pran Pratishtha Consecrated" },
      { label: "Certification", value: "Included Authenticity & Lab Card" },
      { label: "Availability", value: stock },
    ],
    benefitsSection: {
      benefits: preset.benefits,
      wearingDay: preset.wearDay,
      mantra: preset.mantra,
      careTip:
        "Keep away from harsh soaps, perfumes, and chemicals. Wipe gently with a soft dry cloth and store in the sacred pouch when not in use.",
    },
    certificationSection: {
      labTitle: "Independent Lab Verification & Vedic Consecration",
      points: [
        "Every unit is individually inspected for structural authenticity, origin markers, and natural composition.",
        "Ships with an official tamper-evident AstroMul Authenticity & Lab Verification Certificate.",
        "Consecrated with sacred Ganga Jal and traditional Vedic mantras prior to protective packaging.",
      ],
    },
    shippingSection: {
      dispatch: "Dispatched within 24–48 hours after ritual energization.",
      delivery:
        "Free Express Insured Shipping across India (3–5 business days).",
      returns:
        "7-day hassle-free return or replacement if seal & certificate remain intact.",
    },
    ratingBreakdown: buildRatingBreakdown(count),
    reviews: preset.reviews,
  };
}

function inferCategorySlug(title, fallback = "rudraksha") {
  const lower = title.toLowerCase();
  if (/rudraksha|kantha/.test(lower) && !/bracelet|pendant/.test(lower))
    return "rudraksha";
  if (
    /sapphire|pukhraj|emerald|panna|ruby|pearl|coral/.test(lower) &&
    !/ring|pendant/.test(lower)
  )
    return "gemstones";
  if (/yantra/.test(lower)) return "yantras";
  if (/bracelet|pendant|ring|kada/.test(lower)) return "gemstone-jewellery";
  if (/kalash|murti|pooja|puja|havan|shivling/.test(lower))
    return "pooja-samagri";
  if (/sandalwood|gomati|japa|shankh|bowl|ghanti|cushion/.test(lower))
    return "spiritual-accessories";
  return fallback;
}

function buildAllProducts() {
  const map = new Map();

  for (const [categorySlug, collection] of Object.entries(collections)) {
    collection.products.forEach(
      (
        [title, description, price, oldPrice, image, badge, origin, stock],
        index,
      ) => {
        const record = createProductRecord({
          title,
          description,
          price,
          oldPrice,
          image,
          badge,
          origin,
          stock,
          categorySlug,
          index,
        });
        map.set(`${record.categorySlug}/${record.slug}`, record);
      },
    );
  }

  const catalogGroups = [
    ...homeProducts,
    ...featured,
    ...bestsellers,
    ...recommendations,
  ];

  catalogGroups.forEach((item, index) => {
    const categorySlug = inferCategorySlug(item.title);
    const slug = slugify(item.title);
    const key = `${categorySlug}/${slug}`;
    if (!map.has(key)) {
      map.set(
        key,
        createProductRecord({
          title: item.title,
          description: item.subtitle || item.description,
          price: item.price,
          oldPrice: item.old,
          image: item.image,
          badge: item.badge || item.tag || "CERTIFIED",
          origin: item.tag || collections[categorySlug]?.origin,
          ratingText: item.rating,
          categorySlug,
          index,
        }),
      );
    }
  });

  return Array.from(map.values());
}

export const allStoreProducts = buildAllProducts();

const SLUG_ALIASES = {
  "rudraksha/natural-5-mukhi-rudraksha":
    "rudraksha/natural-5-mukhi-rudraksha-mala",
};

export function getProductHref(title, categorySlugHint) {
  const slug = slugify(title);
  if (categorySlugHint) {
    const exact = allStoreProducts.find(
      (item) => item.categorySlug === categorySlugHint && item.slug === slug,
    );
    if (exact) return exact.href;
  }
  const bySlug = allStoreProducts.find((item) => item.slug === slug);
  if (bySlug) return bySlug.href;
  const fallbackCategory = categorySlugHint || inferCategorySlug(title);
  return `/store/${fallbackCategory}/${slug}`;
}

export function getProductByParams(categorySlug, slug) {
  const aliasTarget = SLUG_ALIASES[`${categorySlug}/${slug}`];
  if (aliasTarget) {
    const [targetCat, targetSlug] = aliasTarget.split("/");
    return allStoreProducts.find(
      (item) => item.categorySlug === targetCat && item.slug === targetSlug,
    );
  }
  return (
    allStoreProducts.find(
      (item) => item.categorySlug === categorySlug && item.slug === slug,
    ) || null
  );
}

export function getRelatedProducts(product, limit = 4) {
  const sameCategory = allStoreProducts.filter(
    (item) =>
      item.categorySlug === product.categorySlug && item.slug !== product.slug,
  );
  const others = allStoreProducts.filter(
    (item) => item.categorySlug !== product.categorySlug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAllProductStaticParams() {
  const params = allStoreProducts.map(({ categorySlug, slug }) => ({
    category: categorySlug,
    slug,
  }));
  params.push({
    category: "rudraksha",
    slug: "natural-5-mukhi-rudraksha",
  });
  return params;
}
