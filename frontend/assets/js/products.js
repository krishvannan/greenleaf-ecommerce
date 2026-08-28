const PRODUCTS = [
  {
    id: "1",
    name: "Sunflower Plant",
    slug: "sunflower-plant",
    category: "Flowering Plants",
    categorySlug: "flowering-plants",
    price: 399,
    originalPrice: 599,
    rating: 4.9,
    reviews: 128,
    care: "Easy",
    sunlight: "Full Sun",
    water: "Moderate",
    size: "Medium",
    short: "Vibrant, sun-seeking golden blooms that bring warmth to any garden.",
    description: "The Sunflower Plant is a cheerful, easy-to-grow flowering plant that loves bright, direct sunlight. Its radiant yellow blossoms add lively energy and natural beauty to balconies, gardens, and sunny windowsills.",
    benefits: "Attracts pollinators, easy to care for, and thrives in warm, sunny environments.",
    stock: 20,
    image: "assets/images/plants/flowering/sunflower-plant/main.jpg",
    images: {
      main: "assets/images/plants/flowering/sunflower-plant/main.jpg",
      gallery: [
        "assets/images/plants/flowering/sunflower-plant/gallery.jpg"
      ]
    }
  },
  {
    id: "2",
    name: "Rose Plant",
    slug: "rose-plant",
    category: "Flowering Plants",
    categorySlug: "flowering-plants",
    price: 549,
    originalPrice: 799,
    rating: 4.8,
    reviews: 194,
    care: "Medium",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    size: "Medium",
    short: "Classic fragrant flowers symbolizing elegance, romance, and timeless beauty.",
    description: "Rose Plants produce iconic, fragrant blossoms that elevate any living space or outdoor garden. With proper sunlight and balanced watering, they reward plant lovers with recurring vibrant blooms.",
    benefits: "Delightful floral fragrance, recurring seasonal blooms, and high aesthetic appeal.",
    stock: 15,
    image: "assets/images/plants/flowering/rose-plant/main.jpg",
    images: {
      main: "assets/images/plants/flowering/rose-plant/main.jpg",
      gallery: [
        "assets/images/plants/flowering/rose-plant/gallery.jpg"
      ]
    }
  },
  {
    id: "3",
    name: "Money Plant",
    slug: "money-plant",
    category: "Indoor Plants",
    categorySlug: "indoor-plants",
    price: 499,
    originalPrice: 699,
    rating: 4.8,
    reviews: 245,
    care: "Easy",
    sunlight: "Bright Indirect",
    water: "Moderate",
    size: "Medium",
    short: "A beloved lucky plant with glossy cascading heart-shaped foliage.",
    description: "Money Plant is one of the most popular indoor houseplants, renowned for its air-purifying qualities and effortless maintenance. It flourishes in water or well-draining soil under indirect sunlight.",
    benefits: "Known for bringing positive energy, purifies indoor air, and highly adaptable.",
    stock: 22,
    image: "assets/images/plants/indoor/money-plant/main.jpg",
    images: {
      main: "assets/images/plants/indoor/money-plant/main.jpg",
      gallery: [
        "assets/images/plants/indoor/money-plant/gallery.jpg"
      ]
    }
  },
  {
    id: "4",
    name: "Monstera Deliciosa",
    slug: "monstera-deliciosa",
    category: "Indoor Plants",
    categorySlug: "indoor-plants",
    price: 999,
    originalPrice: 1399,
    rating: 4.9,
    reviews: 302,
    care: "Medium",
    sunlight: "Bright Indirect",
    water: "Moderate",
    size: "Large",
    short: "Iconic Swiss cheese split leaves for a dramatic botanical statement.",
    description: "Monstera Deliciosa is a premier statement plant admired for its spectacular fenestrated green leaves. It transforms modern living rooms, offices, and studios into lush tropical sanctuaries.",
    benefits: "Dramatic architectural leaves, excellent indoor air enhancer, and vigorous grower.",
    stock: 18,
    image: "assets/images/plants/indoor/monstera-deliciosa/main.jpg",
    images: {
      main: "assets/images/plants/indoor/monstera-deliciosa/main.jpg",
      gallery: [
        "assets/images/plants/indoor/monstera-deliciosa/gallery.jpg"
      ]
    }
  },
  {
    id: "5",
    name: "Hibiscus Plant",
    slug: "hibiscus-plant",
    category: "Outdoor Plants",
    categorySlug: "outdoor-plants",
    price: 649,
    originalPrice: 899,
    rating: 4.7,
    reviews: 115,
    care: "Medium",
    sunlight: "Direct Sunlight",
    water: "High",
    size: "Large",
    short: "Lush tropical shrub with bold, large-petaled exotic flowers.",
    description: "Hibiscus is a magnificent flowering outdoor shrub known for its large, tropical blossoms in rich shades. It thrives under direct sunlight and adds a burst of paradise to balconies and patios.",
    benefits: "Continuous blooming in warm weather, attracts hummingbirds & butterflies.",
    stock: 14,
    image: "assets/images/plants/outdoor/hibiscus-plant/main.jpg",
    images: {
      main: "assets/images/plants/outdoor/hibiscus-plant/main.jpg",
      gallery: [
        "assets/images/plants/outdoor/hibiscus-plant/gallery.jpg"
      ]
    }
  },
  {
    id: "6",
    name: "Snake Plant",
    slug: "snake-plant",
    category: "Outdoor Plants",
    categorySlug: "outdoor-plants",
    price: 499,
    originalPrice: 699,
    rating: 4.8,
    reviews: 214,
    care: "Easy",
    sunlight: "Low to Bright",
    water: "Low",
    size: "Medium",
    short: "An indestructible, architectural plant with upright sword-like foliage.",
    description: "Snake Plant (Sansevieria) is practically indestructible. It withstands drought, adapts to both outdoor sunlight and low indoor light, and releases oxygen throughout the night.",
    benefits: "Exceptional air purifier, drought-tolerant, beginner-proof maintenance.",
    stock: 25,
    image: "assets/images/plants/outdoor/snake-plant/main.jpg",
    images: {
      main: "assets/images/plants/outdoor/snake-plant/main.jpg",
      gallery: [
        "assets/images/plants/outdoor/snake-plant/gallery.jpg"
      ]
    }
  },
  {
    id: "7",
    name: "Aloe Vera",
    slug: "aloe-vera",
    category: "Succulents",
    categorySlug: "succulents",
    price: 349,
    originalPrice: 499,
    rating: 4.7,
    reviews: 185,
    care: "Easy",
    sunlight: "Bright Sunlight",
    water: "Low",
    size: "Small",
    short: "Famous medicinal succulent with thick, soothing gel-filled fronds.",
    description: "Aloe Vera is a revered succulent with thick, fleshy lance-shaped leaves containing cooling, soothing gel. It thrives with minimal water and loves sunny spots on desks and windowsills.",
    benefits: "Natural skin-soothing gel, requires minimal watering, ideal for sunny corners.",
    stock: 28,
    image: "assets/images/plants/succulents/aloe-vera/main.jpg",
    images: {
      main: "assets/images/plants/succulents/aloe-vera/main.jpg",
      gallery: [
        "assets/images/plants/succulents/aloe-vera/gallery.jpg"
      ]
    }
  },
  {
    id: "8",
    name: "Jade Plant",
    slug: "jade-plant",
    category: "Succulents",
    categorySlug: "succulents",
    price: 649,
    originalPrice: 849,
    rating: 4.7,
    reviews: 183,
    care: "Easy",
    sunlight: "Bright Indirect",
    water: "Low",
    size: "Small",
    short: "Charming tree-like succulent symbolizing prosperity and good fortune.",
    description: "The Jade Plant is a long-living succulent with thick woody stems and glossy jade-green oval leaves. It creates a miniature tree aesthetic that fits beautifully in modern interiors.",
    benefits: "Drought-tolerant, long lifespan, symbol of prosperity and growth.",
    stock: 20,
    image: "assets/images/plants/succulents/jade-plant/main.jpg",
    images: {
      main: "assets/images/plants/succulents/jade-plant/main.jpg",
      gallery: [
        "assets/images/plants/succulents/jade-plant/gallery.jpg"
      ]
    }
  }
];
