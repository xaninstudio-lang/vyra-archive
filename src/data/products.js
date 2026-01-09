export const products = [
  {
    id: 1,
    name: "V1 COMPRESSION ARMOR",
    price: 85,
    category: "Upper",
    image: "/1-item-1.jpg", 
    images: ["/1-item-1.jpg", "/1-item-2.jpg", "/1-item-3.jpg"], // Added for thumbnails
    stock: 3, // For "Critical Stock" UI
    description: "Heat-mapped ventilation. Seamless discipline. Engineered for high-output thermoregulation during extreme training cycles.",
    specs: { response: "High", durability: "Armor", weight: "Ultra" }
  },
  {
    id: 2,
    name: "APEX UTILITY SHORTS",
    price: 65,
    category: "Lower",
    image: "/2-item-1.jpg",
    images: ["/2-item-1.jpg", "/2-item-2.jpg", ],
    stock: 12,
    description: "Ripstop durability. Unrestricted movement. Zero distractions. Pure performance reinforced for high-velocity movement.",
    specs: { response: "Instant", durability: "Elite", weight: "Light" }
  },
  {
    id: 3,
    name: "ONYX-RED TRAINER",
    price: 180,
    category: "Footwear",
    image: "/3-item-1.jpg",
    images: ["/3-item-1.jpg", "/3-item-2.jpg", "/3-item-3.jpg"],
    stock: 0, // Will show as "Out of Arsenal"
    description: "Carbon-plated core. Maximum explosiveness. Anatomically sculpted for ground-contact efficiency.",
    specs: { response: "Elite", durability: "Armor", weight: "Mid" }
  },
  {
    id: 4,
    name: "KINETIC WIND-SHELL",
    price: 120,
    category: "Upper",
    image: "/4-item-1.jpg",
    images: ["/4-item-1.jpg", "/4-item-2.jpg", "/4-item-3.jpg"],
    stock: 8,
    description: "Ultralight weather protection. Zero bulk. Advanced membrane technology for breathable shielding.",
    specs: { response: "Active", durability: "Shield", weight: "Feather" }
  },
  {
    id: 5,
    name: "CORE-STRIKE TIGHTS",
    price: 75,
    category: "Lower",
    image: "/5-item-1.jpg",
    images: ["/5-item-1.jpg", "/5-item-2.jpg" ],
    stock: 4,
    description: "Zoned compression for muscle recovery. Kinetic mapping supports key muscle groups during impact.",
    specs: { response: "Medium", durability: "Elite", weight: "Ultra" }
  },
  {
    id: 6,
    name: "VYRA HYDRATION FLASK",
    price: 45,
    category: "Footwear",
    image: "/6-item-1.jpg",
    images: ["/6-item-1.jpg", "/6-item-2.jpg", "/6-item-3.jpg"],
    stock: 15,
    description: "Matte finish. Grade-A insulated steel. Maintains thermal integrity for 24+ hour cycles.",
    specs: { response: "N/A", durability: "Grade-A", weight: "Solid" }
  },
  {
  id: 7,
  name: "STRIKE ELITE JACKET",
  price: 130,
  category: "Upper",
  image: "/7-item-1.jpg",
  images: ["/7-item-1.jpg", "/7-item-2.jpg", "/7-item-3.jpg"],
  stock: 6,
  description: "Premium lightweight sports jacket with aerodynamic panels and water-resistant fabric. Racing-red seams enhance style and technical performance.",
  specs: {
    material: "Lightweight water-resistant polyester",
    fit: "Athletic",
    durability: "Elite"
  }
},
{
  id: 8,
  name: "VYRA RUNNER PRO",
  price: 140,
  category: "Footwear",
  image: "/8-item-1.jpg",
  images: ["/8-item-1.jpg", "/8-item-2.jpg", "/8-item-3.jpg"],
  stock: 5,
  description: "High-performance sports sneakers with breathable mesh, lightweight cushioning, and technical sole for ultimate speed and comfort.",
  specs: {
    material: "Mesh + Synthetic",
    fit: "Athletic",
    durability: "Elite"
  }
},
{
  id: 9,
  name: "AERO-FLEX TIGHTS",
  price: 80,
  category: "Lower",
  image: "/9-item-1.jpg",
  images: ["/9-item-1.jpg", "/9-item-2.jpg", "/9-item-3.jpg"],
  stock: 5,
  description: "Full-length performance tights with high waistband and technical stretch panels for ultimate mobility and comfort.",
  specs: {
    material: "Elastic polyester blend",
    fit: "Compression",
    durability: "Elite"
  }
},
{
  id: 10,
  name: "VOLT-X TRACK JACKET",
  price: 135,
  category: "Upper",
  image: "/10-item-1.jpg",
  images: ["/10-item-1.jpg", "/10-item-2.jpg", "/10-item-3.jpg"],
  stock: 6,
  description: "Lightweight zip-up track jacket with technical panels and elastic cuffs for comfort and performance. Cyber blue colorway with subtle reflective accents.",
  specs: {
    material: "Lightweight polyester blend",
    fit: "Athletic",
    durability: "Premium"
  }
},
{
  id: 11,
  name: "FLASH STRIDE SNEAKERS",
  price: 150,
  category: "Footwear",
  image: "/11-item-1.jpg",
  images: ["/11-item-1.jpg", "/11-item-2.jpg", "/11-item-3.jpg"],
  stock: 5,
  description: "Premium sports sneakers with breathable mesh, reinforced sole, lightweight cushioning, and safety orange accents for style and performance.",
  specs: {
    material: "Mesh + Synthetic",
    fit: "Athletic",
    durability: "Elite"
  }
},
{
  id: 12,
  name: "VELOCITY TECH SHORTS",
  price: 90,
  category: "Lower",
  image: "/12-item-1.jpg",
  images: ["/12-item-1.jpg", "/12-item-2.jpg", "/12-item-3.jpg"],
  stock: 6,
  description: "Performance sports shorts with breathable panels, reinforced stitching, and volt green accent seams for a dynamic look and optimal comfort.",
  specs: {
    material: "Lightweight breathable polyester",
    fit: "Athletic",
    durability: "Elite"
  },
  
},
{
  id: 13,
  name: "IGNITE PERFORMANCE TOP",
  price: 95,
  category: "Upper",
  image: "/13-item-1.jpg",
  images: ["/13-item-1.jpg", "/13-item-2.jpg", "/13-item-3.jpg"],
  stock: 6,
  description: "Long-sleeve crop top with moisture-wicking fabric, thumb-hole cuffs, and athletic cut for optimal mobility. Safety orange color with black accents.",
  specs: {
    material: "Moisture-wicking polyester blend",
    fit: "Athletic",
    durability: "Premium"
  }
},
{
  id: 14,
  name: "FIRESTREAK RUNNERS",
  price: 155,
  category: "Footwear",
  image: "/14-item-1.jpg",
  images: ["/14-item-1.jpg", "/14-item-2.jpg", "/14-item-3.jpg"],
  stock: 5,
  description: "Performance running shoes with breathable mesh, reinforced sole, lightweight cushioning, and racing-red accents for style and speed.",
  specs: {
    material: "Mesh + Synthetic",
    fit: "Athletic",
    durability: "Elite"
  }
},
{
  id: 15,
  name: "CYBERFLOW LEGGINGS",
  price: 85,
  category: "Lower",
  image: "/15-item-1.jpg",
  images: ["/15-item-1.jpg", "/15-item-2.jpg", "/15-item-3.jpg"],
  stock: 5,
  description: "Full-length performance leggings with cyber blue accent panels, compression support, high waistband, and breathable stretch fabric for ultimate mobility.",
  specs: {
    material: "Elastic polyester blend",
    fit: "Compression",
    durability: "Elite"
  }
  
},
{
  id: 16,
  name: "VOLT-X TECH HOODIE",
  price: 140,
  category: "Upper",
  image: "/16-item-1.jpg",
  images: ["/16-item-1.jpg", "/16-item-2.jpg" ],
  stock: 5,
  description: "Lightweight long-sleeve hoodie with ergonomic stitching, zip closure, and breathable technical fabric. Volt green with black accents for performance and style.",
  specs: {
    material: "Technical polyester blend",
    fit: "Athletic",
    durability: "Premium"
  }
},












];