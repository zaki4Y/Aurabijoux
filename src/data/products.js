// Sample product data for the jewelry store
export const products = [
  {
    id: 1,
    name: "Eternal Diamond Ring",
    price: 3500,
    originalPrice: 4200,
    category: "rings",
    metal: "gold",
    stone: "diamond",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1605100804764-9f4c0b01f2b5?w=600&h=600&fit=crop&crop=center",
    ],
    description: "A stunning diamond ring featuring a brilliant-cut center stone with delicate pavé setting. Crafted in 18k white gold.",
    details: {
      metal: "18k White Gold",
      stone: "1.5ct Round Brilliant Diamond",
      setting: "Pavé setting",
      band: "4mm comfort fit",
      certification: "GIA certified"
    },
    inStock: true,
    isNew: false,
    isBestseller: true
  },
  {
    id: 2,
    name: "Pearl Drop Necklace",
    price: 850,
    category: "necklaces",
    metal: "gold",
    stone: "pearl",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1515562141208-9c7b5ad5b05f?w=600&h=600&fit=crop&crop=center",
    ],
    description: "Elegant freshwater pearl pendant on a delicate gold chain. Perfect for both casual and formal occasions.",
    details: {
      metal: "14k Yellow Gold",
      stone: "Freshwater Pearl (10-12mm)",
      chain: "18-inch cable chain",
      clasp: "Spring ring clasp",
      care: "Avoid chemicals and perfume"
    },
    inStock: true,
    isNew: true,
    isBestseller: false
  },
  {
    id: 3,
    name: "Sapphire Stud Earrings",
    price: 1200,
    category: "earrings",
    metal: "gold",
    stone: "sapphire",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=400&h=400&fit=crop&crop=center",
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1635767798638-4c8e5d3c8e5d?w=600&h=600&fit=crop&crop=center",
    ],
    description: "Classic sapphire and diamond stud earrings in 18k white gold. Timeless elegance for everyday wear.",
    details: {
      metal: "18k White Gold",
      stone: "Ceylon Sapphire (6mm), Diamond accents",
      setting: "Martini setting",
      back: "Comfort push back",
      warranty: "Lifetime stone guarantee"
    },
    inStock: true,
    isNew: false,
    isBestseller: true
  },
  {
    id: 4,
    name: "Vintage Gold Bracelet",
    price: 2300,
    category: "bracelets",
    metal: "gold",
    stone: "none",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop&crop=center",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad1?w=600&h=600&fit=crop&crop=center",
    ],
    description: "Art Deco inspired gold bracelet with intricate detailing. A statement piece for the sophisticated wearer.",
    details: {
      metal: "18k Yellow Gold",
      width: "12mm",
      length: "7.5 inches",
      closure: "Box clasp with safety chain",
      style: "Art Deco inspired"
    },
    inStock: true,
    isNew: false,
    isBestseller: false
  },
  {
    id: 5,
    name: "Emerald Halo Ring",
    price: 4800,
    category: "rings",
    metal: "gold",
    stone: "emerald",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1605100804764-9f4c0b01f2b5?w=600&h=600&fit=crop&crop=center",
    ],
    description: "Breathtaking emerald center stone surrounded by a halo of brilliant diamonds in 18k white gold.",
    details: {
      metal: "18k White Gold",
      stone: "Colombian Emerald (2ct), Diamond halo",
      setting: "Halo setting",
      band: "Comfort fit band",
      certification: "Gübelin certified emerald"
    },
    inStock: true,
    isNew: true,
    isBestseller: true
  },
  {
    id: 6,
    name: "Diamond Tennis Bracelet",
    price: 3200,
    category: "bracelets",
    metal: "gold",
    stone: "diamond",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop&crop=center",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop&crop=center",
    ],
    description: "Classic tennis bracelet featuring perfectly matched round diamonds in 18k white gold.",
    details: {
      metal: "18k White Gold",
      stone: "3ct Total Weight Round Diamonds",
      length: "7.5 inches",
      setting: "Shared prong setting",
      certification: "G-H color, VS clarity"
    },
    inStock: true,
    isNew: false,
    isBestseller: true
  }
];

export const collections = [
  {
    id: 1,
    name: "Timeless Classics",
    description: "Eternal designs that never go out of style awsome",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop&crop=center",
    products: products.filter(p => p.category === 'necklaces' || p.category === 'bracelets')
  },
  {
    id: 2,
    name: "Modern Elegance",
    description: "Contemporary pieces for today's sophisticated woman",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=600&h=400&fit=crop&crop=center",
    products: products.filter(p => p.category === 'earrings' || p.isNew)
  },
  {
    id: 3,
    name: "Precious Stones",
    description: "Rare and beautiful gemstones in stunning settings",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop&crop=center",
    products: products.filter(p => p.stone && p.stone !== 'none' && p.category === 'rings')
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, NY",
    rating: 5,
    comment: "The quality of my diamond ring exceeded all expectations. The craftsmanship is absolutely stunning and the customer service was impeccable.",
    product: "Eternal Diamond Ring"
  },
  {
    id: 2,
    name: "Emily Chen",
    location: "Los Angeles, CA",
    rating: 5,
    comment: "I've never received so many compliments on my sapphire earrings. They're my go-to piece for special occasions.",
    product: "Sapphire Stud Earrings"
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    location: "Miami, FL",
    rating: 5,
    comment: "The pearl necklace I purchased was the perfect gift for my daughter's graduation. Beautiful packaging and fast delivery!",
    product: "Pearl Drop Necklace"
  }
];