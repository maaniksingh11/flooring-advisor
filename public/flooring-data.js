const FLOORING_TYPES = [
  {
    id: "hardwood",
    name: "Hardwood",
    description: "Classic solid wood planks, timeless and adds home value.",
    costRange: "$6–$12/sqft installed",
    maintenance: "medium",
    swatch: "#8B5E3C",
    pros: ["Timeless look", "Increases home value", "Can be refinished"],
    cons: ["Warps in humidity", "Scratches from pets", "Higher cost"],
    filterProps: {
      thicknessRange: "18–20mm (solid) / 10–14mm (engineered)",
      thicknessCategory: ["thick"],
      waterproof: false,
      waterResistant: false,
      scratchResistant: false,
      soundInsulation: true,
      underlaymentIncluded: false,
      radiantHeatCompatible: true,
      lowVOC: false,
      easyDIY: false,
    },
    suppliers: [
      { name: "Home Depot", url: "https://www.homedepot.com/s/hardwood%20flooring", note: "Wide selection, in-store samples" },
      { name: "Lowe's", url: "https://www.lowes.com/search?searchTerm=hardwood+flooring", note: "Price match guarantee" },
      { name: "Floor & Decor", url: "https://www.flooranddecor.com/search?q=hardwood+flooring", note: "Specialty retailer, best variety" },
      { name: "Wayfair", url: "https://www.wayfair.com/keyword.php?keyword=hardwood+flooring", note: "Ships to door" },
    ],
    scores: {
      rooms: { living: 3, bedroom: 3, dining: 3, kitchen: 1, bathroom: 0, basement: 0 },
      pets: { none: 3, yes: 1 },
      kids: { none: 3, yes: 1 },
      traffic: { low: 3, medium: 2, high: 1 },
      allergies: { none: 3, yes: 3 },
      budget: { low: 0, mid: 2, high: 3 },
      aesthetic: { modern: 2, rustic: 3, traditional: 3, minimalist: 2 },
      climate: { dry: 3, cold: 2, humid: 0, mixed: 1 },
    },
  },
  {
    id: "lvp",
    name: "Luxury Vinyl Plank (LVP)",
    description: "Waterproof, durable planks that mimic wood or stone.",
    costRange: "$3–$7/sqft installed",
    maintenance: "low",
    swatch: "#B8956A",
    pros: ["100% waterproof", "Scratch resistant", "Affordable", "Easy install"],
    cons: ["Can't be refinished", "Feels less premium underfoot"],
    filterProps: {
      thicknessRange: "4–12mm",
      thicknessCategory: ["thin", "standard", "thick"],
      waterproof: true,
      waterResistant: true,
      scratchResistant: true,
      soundInsulation: false,
      underlaymentIncluded: true,
      radiantHeatCompatible: true,
      lowVOC: true,
      easyDIY: true,
    },
    suppliers: [
      { name: "Home Depot", url: "https://www.homedepot.com/s/luxury%20vinyl%20plank%20flooring", note: "LifeProof & TrafficMaster brands" },
      { name: "Lowe's", url: "https://www.lowes.com/search?searchTerm=luxury+vinyl+plank+flooring", note: "Style Selections & allen+roth" },
      { name: "Sam's Club", url: "https://www.samsclub.com/s/luxury%20vinyl%20plank%20flooring", note: "Bulk pricing, great value" },
      { name: "Costco", url: "https://www.costco.com/s?keyword=luxury+vinyl+plank+flooring", note: "Seasonal deals" },
      { name: "Floor & Decor", url: "https://www.flooranddecor.com/search?q=luxury+vinyl+plank", note: "Pro-grade options" },
      { name: "Wayfair", url: "https://www.wayfair.com/keyword.php?keyword=luxury+vinyl+plank+flooring", note: "Ships to door" },
    ],
    scores: {
      rooms: { living: 3, bedroom: 3, dining: 3, kitchen: 3, bathroom: 3, basement: 3 },
      pets: { none: 3, yes: 3 },
      kids: { none: 3, yes: 3 },
      traffic: { low: 3, medium: 3, high: 3 },
      allergies: { none: 3, yes: 3 },
      budget: { low: 3, mid: 3, high: 2 },
      aesthetic: { modern: 3, rustic: 2, traditional: 2, minimalist: 3 },
      climate: { dry: 3, cold: 3, humid: 3, mixed: 3 },
    },
  },
  {
    id: "tile",
    name: "Ceramic / Porcelain Tile",
    description: "Extremely durable and water-resistant. Ideal for wet areas.",
    costRange: "$4–$10/sqft installed",
    maintenance: "low",
    swatch: "#C8C8C8",
    pros: ["Waterproof", "Very durable", "Easy to clean", "Many styles"],
    cons: ["Cold underfoot", "Hard on joints", "Grout needs sealing"],
    filterProps: {
      thicknessRange: "6–10mm",
      thicknessCategory: ["standard", "thick"],
      waterproof: true,
      waterResistant: true,
      scratchResistant: true,
      soundInsulation: false,
      underlaymentIncluded: false,
      radiantHeatCompatible: true,
      lowVOC: true,
      easyDIY: false,
    },
    suppliers: [
      { name: "Home Depot", url: "https://www.homedepot.com/s/porcelain%20tile%20flooring", note: "Huge in-store tile selection" },
      { name: "Lowe's", url: "https://www.lowes.com/search?searchTerm=porcelain+tile+flooring", note: "Custom order available" },
      { name: "Floor & Decor", url: "https://www.flooranddecor.com/search?q=porcelain+tile", note: "Best specialty selection" },
      { name: "Wayfair", url: "https://www.wayfair.com/keyword.php?keyword=porcelain+tile+flooring", note: "Ships to door" },
      { name: "Costco", url: "https://www.costco.com/s?keyword=tile+flooring", note: "Seasonal bulk deals" },
    ],
    scores: {
      rooms: { living: 2, bedroom: 1, dining: 2, kitchen: 3, bathroom: 3, basement: 3 },
      pets: { none: 3, yes: 3 },
      kids: { none: 3, yes: 3 },
      traffic: { low: 3, medium: 3, high: 3 },
      allergies: { none: 3, yes: 3 },
      budget: { low: 2, mid: 3, high: 3 },
      aesthetic: { modern: 3, rustic: 2, traditional: 2, minimalist: 3 },
      climate: { dry: 3, cold: 1, humid: 3, mixed: 3 },
    },
  },
  {
    id: "laminate",
    name: "Laminate",
    description: "Budget-friendly wood-look flooring with a photo-realistic top layer.",
    costRange: "$2–$5/sqft installed",
    maintenance: "low",
    swatch: "#A0785A",
    pros: ["Very affordable", "Easy DIY install", "Scratch resistant"],
    cons: ["Not waterproof", "Can't be refinished", "Hollow sound"],
    filterProps: {
      thicknessRange: "6–12mm",
      thicknessCategory: ["standard", "thick"],
      waterproof: false,
      waterResistant: false,
      scratchResistant: true,
      soundInsulation: false,
      underlaymentIncluded: true,
      radiantHeatCompatible: false,
      lowVOC: false,
      easyDIY: true,
    },
    suppliers: [
      { name: "Home Depot", url: "https://www.homedepot.com/s/laminate%20flooring", note: "Pergo & LifeProof brands" },
      { name: "Lowe's", url: "https://www.lowes.com/search?searchTerm=laminate+flooring", note: "Pergo & Style Selections" },
      { name: "Sam's Club", url: "https://www.samsclub.com/s/laminate%20flooring", note: "Great bulk value" },
      { name: "Costco", url: "https://www.costco.com/s?keyword=laminate+flooring", note: "Seasonal availability" },
      { name: "Wayfair", url: "https://www.wayfair.com/keyword.php?keyword=laminate+flooring", note: "Ships to door" },
    ],
    scores: {
      rooms: { living: 3, bedroom: 3, dining: 3, kitchen: 2, bathroom: 1, basement: 1 },
      pets: { none: 3, yes: 2 },
      kids: { none: 3, yes: 2 },
      traffic: { low: 3, medium: 3, high: 2 },
      allergies: { none: 3, yes: 3 },
      budget: { low: 3, mid: 3, high: 1 },
      aesthetic: { modern: 2, rustic: 2, traditional: 3, minimalist: 2 },
      climate: { dry: 3, cold: 2, humid: 1, mixed: 2 },
    },
  },
  {
    id: "carpet",
    name: "Carpet",
    description: "Soft, warm, and cozy — best for bedrooms and low-traffic areas.",
    costRange: "$2–$6/sqft installed",
    maintenance: "medium",
    swatch: "#D4C5B0",
    pros: ["Warm and comfortable", "Sound dampening", "Affordable"],
    cons: ["Traps allergens", "Stains easily", "Wears over time"],
    filterProps: {
      thicknessRange: "10–25mm (pile + pad)",
      thicknessCategory: ["thick"],
      waterproof: false,
      waterResistant: false,
      scratchResistant: true,
      soundInsulation: true,
      underlaymentIncluded: false,
      radiantHeatCompatible: false,
      lowVOC: false,
      easyDIY: false,
    },
    suppliers: [
      { name: "Home Depot", url: "https://www.homedepot.com/s/carpet+flooring", note: "Free in-home measurement" },
      { name: "Lowe's", url: "https://www.lowes.com/search?searchTerm=carpet+flooring", note: "Installation services available" },
      { name: "Sam's Club", url: "https://www.samsclub.com/s/carpet+flooring", note: "Area rug options" },
      { name: "Wayfair", url: "https://www.wayfair.com/keyword.php?keyword=carpet+flooring", note: "Wide style variety" },
    ],
    scores: {
      rooms: { living: 2, bedroom: 3, dining: 1, kitchen: 0, bathroom: 0, basement: 1 },
      pets: { none: 3, yes: 0 },
      kids: { none: 3, yes: 1 },
      traffic: { low: 3, medium: 2, high: 0 },
      allergies: { none: 2, yes: 0 },
      budget: { low: 3, mid: 2, high: 1 },
      aesthetic: { modern: 1, rustic: 2, traditional: 3, minimalist: 1 },
      climate: { dry: 3, cold: 3, humid: 1, mixed: 2 },
    },
  },
  {
    id: "cork",
    name: "Cork",
    description: "Eco-friendly, cushiony, and naturally antimicrobial.",
    costRange: "$3–$7/sqft installed",
    maintenance: "medium",
    swatch: "#C4A882",
    pros: ["Eco-friendly", "Soft underfoot", "Natural insulator", "Antimicrobial"],
    cons: ["Dents under heavy furniture", "Needs sealing", "Limited styles"],
    filterProps: {
      thicknessRange: "4–12mm",
      thicknessCategory: ["standard", "thick"],
      waterproof: false,
      waterResistant: true,
      scratchResistant: false,
      soundInsulation: true,
      underlaymentIncluded: false,
      radiantHeatCompatible: true,
      lowVOC: true,
      easyDIY: true,
    },
    suppliers: [
      { name: "Home Depot", url: "https://www.homedepot.com/s/cork+flooring", note: "Limited in-store, order online" },
      { name: "Floor & Decor", url: "https://www.flooranddecor.com/search?q=cork+flooring", note: "Best specialty selection" },
      { name: "Wayfair", url: "https://www.wayfair.com/keyword.php?keyword=cork+flooring", note: "Good online variety" },
    ],
    scores: {
      rooms: { living: 2, bedroom: 3, dining: 2, kitchen: 2, bathroom: 1, basement: 1 },
      pets: { none: 3, yes: 1 },
      kids: { none: 3, yes: 2 },
      traffic: { low: 3, medium: 2, high: 1 },
      allergies: { none: 3, yes: 3 },
      budget: { low: 1, mid: 3, high: 2 },
      aesthetic: { modern: 2, rustic: 3, traditional: 2, minimalist: 2 },
      climate: { dry: 2, cold: 3, humid: 2, mixed: 2 },
    },
  },
  {
    id: "concrete",
    name: "Polished Concrete",
    description: "Industrial-modern aesthetic, extremely durable and low maintenance.",
    costRange: "$3–$8/sqft installed",
    maintenance: "low",
    swatch: "#9E9E9E",
    pros: ["Extremely durable", "Unique look", "Easy to clean", "Radiant heat compatible"],
    cons: ["Hard and cold underfoot", "Can crack", "Requires sealing"],
    filterProps: {
      thicknessRange: "Existing slab (varies)",
      thicknessCategory: ["thick"],
      waterproof: false,
      waterResistant: true,
      scratchResistant: true,
      soundInsulation: false,
      underlaymentIncluded: false,
      radiantHeatCompatible: true,
      lowVOC: true,
      easyDIY: false,
    },
    suppliers: [
      { name: "Home Depot", url: "https://www.homedepot.com/s/concrete+floor+coating", note: "Rustoleum EpoxyShield kits" },
      { name: "Lowe's", url: "https://www.lowes.com/search?searchTerm=concrete+floor+coating", note: "Armor Seal & epoxy kits" },
      { name: "Sam's Club", url: "https://www.samsclub.com/s/epoxy+floor+coating", note: "Garage & basement kits" },
    ],
    scores: {
      rooms: { living: 2, bedroom: 1, dining: 2, kitchen: 3, bathroom: 2, basement: 3 },
      pets: { none: 3, yes: 3 },
      kids: { none: 3, yes: 2 },
      traffic: { low: 3, medium: 3, high: 3 },
      allergies: { none: 3, yes: 3 },
      budget: { low: 1, mid: 3, high: 3 },
      aesthetic: { modern: 3, rustic: 1, traditional: 0, minimalist: 3 },
      climate: { dry: 3, cold: 1, humid: 2, mixed: 2 },
    },
  },
];

const FILTER_BONUS = 2;

function getRecommendations(answers) {
  const activeFilters = answers.filters || {};

  return FLOORING_TYPES.map((floor) => {
    let score = 0;
    const s = floor.scores;
    const fp = floor.filterProps;

    answers.rooms.forEach((room) => { score += s.rooms[room] ?? 0; });
    score += s.pets[answers.pets] ?? 0;
    score += s.kids[answers.kids] ?? 0;
    score += s.traffic[answers.traffic] ?? 0;
    score += s.allergies[answers.allergies] ?? 0;
    score += s.budget[answers.budget] ?? 0;
    score += s.aesthetic[answers.aesthetic] ?? 0;
    score += s.climate[answers.climate] ?? 0;

    // Optional filter bonuses — only boost, never penalize
    if (activeFilters.waterproof && fp.waterproof) score += FILTER_BONUS;
    if (activeFilters.waterResistant && fp.waterResistant) score += FILTER_BONUS;
    if (activeFilters.scratchResistant && fp.scratchResistant) score += FILTER_BONUS;
    if (activeFilters.soundInsulation && fp.soundInsulation) score += FILTER_BONUS;
    if (activeFilters.underlaymentIncluded && fp.underlaymentIncluded) score += FILTER_BONUS;
    if (activeFilters.radiantHeatCompatible && fp.radiantHeatCompatible) score += FILTER_BONUS;
    if (activeFilters.lowVOC && fp.lowVOC) score += FILTER_BONUS;
    if (activeFilters.easyDIY && fp.easyDIY) score += FILTER_BONUS;

    if (activeFilters.thickness && fp.thicknessCategory.includes(activeFilters.thickness)) {
      score += FILTER_BONUS;
    }

    return { ...floor, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
