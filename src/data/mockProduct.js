export const mockProduct = {
  id: "air-jordan-1-retro-high",
  slug: "air-jordan-1-retro-high",
  name: "Air Jordan 1 Retro High OG",
  subtitle: "Classic Basketball Shoe",
  description: "The Air Jordan 1 Retro High OG remains true to the original with premium materials and iconic design elements. This legendary silhouette combines heritage basketball performance with street-ready style.",
  brand: "Jordan",
  category: "shoes",
  originalPrice: 170,
  salePrice: 144.50,
  currency: "USD",
  rating: 4.8,
  reviewCount: 2847,
  images: [
    {
      id: "img-1",
      url: "/red-jordan/main-image.png",
      alt: "Air Jordan 1 Retro High OG - Front View",
      type: "image"
    },
    {
      id: "img-2", 
      url: "/red-jordan/AIR+JORDAN+1+RETRO+HIGH+OG+GS_10.png",
      alt: "Air Jordan 1 Retro High OG - Side View",
      type: "image"
    },
    {
      id: "img-3",
      url: "/red-jordan/AIR+JORDAN+1+RETRO+HIGH+OG+GS_11.png", 
      alt: "Air Jordan 1 Retro High OG - Back View",
      type: "image"
    },
    {
      id: "img-4",
      url: "/red-jordan/AIR+JORDAN+1+RETRO+HIGH+OG+GS_13.png", 
      alt: "Air Jordan 1 Retro High OG - Detail View",
      type: "image"
    }
  ],
  variants: {
    colors: [
      {
        id: "chicago",
        name: "Chicago",
        hex: "#E31E24",
        images: ["/red-jordan/main-image.png", "/red-jordan/AIR+JORDAN+1+RETRO+HIGH+OG+GS_10.png", "/red-jordan/AIR+JORDAN+1+RETRO+HIGH+OG+GS_11.png", "/red-jordan/AIR+JORDAN+1+RETRO+HIGH+OG+GS_13.png"]
      },
      {
        id: "bred",
        name: "Bred",
        hex: "#000000",
        images: ["/blackWhite-jordan/more-images_2.png", "/blackWhite-jordan/more-images_3.png", "/blackWhite-jordan/more-images_7.png", "/blackWhite-jordan/more-images_8.png"]
      },
      {
        id: "royal",
        name: "Royal Blue",
        hex: "#1E3A8A",
        images: ["/skyblue-jordan/more-images_1.png", "/skyblue-jordan/more-images_3.png", "/skyblue-jordan/more-images_6.png", "/skyblue-jordan/more-images_8.png"]
      }
    ],
    sizes: [
      { id: "7", name: "7", us: "7", uk: "6", eu: "40" },
      { id: "8", name: "8", us: "8", uk: "7", eu: "41" },
      { id: "9", name: "9", us: "9", uk: "8", eu: "42" },
      { id: "10", name: "10", us: "10", uk: "9", eu: "43" },
      { id: "11", name: "11", us: "11", uk: "10", eu: "44" },
      { id: "12", name: "12", us: "12", uk: "11", eu: "45" }
    ]
  },
  skus: [
    { id: "bred-7", colorId: "bred", sizeId: "7", stock: 5, price: 144.50 },
    { id: "bred-8", colorId: "bred", sizeId: "8", stock: 0, price: 144.50 },
    { id: "bred-9", colorId: "bred", sizeId: "9", stock: 12, price: 144.50 },
    { id: "bred-10", colorId: "bred", sizeId: "10", stock: 8, price: 144.50 },
    { id: "bred-11", colorId: "bred", sizeId: "11", stock: 3, price: 144.50 },
    { id: "bred-12", colorId: "bred", sizeId: "12", stock: 7, price: 144.50 },
    
    { id: "chicago-7", colorId: "chicago", sizeId: "7", stock: 3, price: 144.50 },
    { id: "chicago-8", colorId: "chicago", sizeId: "8", stock: 7, price: 144.50 },
    { id: "chicago-9", colorId: "chicago", sizeId: "9", stock: 15, price: 144.50 },
    { id: "chicago-10", colorId: "chicago", sizeId: "10", stock: 0, price: 144.50 },
    { id: "chicago-11", colorId: "chicago", sizeId: "11", stock: 9, price: 144.50 },
    { id: "chicago-12", colorId: "chicago", sizeId: "12", stock: 4, price: 144.50 },
    
    { id: "royal-7", colorId: "royal", sizeId: "7", stock: 9, price: 144.50 },
    { id: "royal-8", colorId: "royal", sizeId: "8", stock: 4, price: 144.50 },
    { id: "royal-9", colorId: "royal", sizeId: "9", stock: 11, price: 144.50 },
    { id: "royal-10", colorId: "royal", sizeId: "10", stock: 6, price: 144.50 },
    { id: "royal-11", colorId: "royal", sizeId: "11", stock: 8, price: 144.50 },
    { id: "royal-12", colorId: "royal", sizeId: "12", stock: 2, price: 144.50 }
  ],
  features: [
    "Premium leather upper construction",
    "Air-Sole unit in heel for cushioning",
    "Rubber outsole with pivot circle traction",
    "Classic Jordan Wings logo",
    "OG colorway and materials",
    "Iconic silhouette from 1985"
  ],
  sizeGuide: {
    title: "Jordan Sizing Guide",
    description: "Jordan shoes typically run true to size. For the best fit, we recommend going with your normal shoe size. If you're between sizes, consider going up half a size.",
    chart: [
      { us: "7", uk: "6", eu: "40", cm: "25.0" },
      { us: "8", uk: "7", eu: "41", cm: "26.0" },
      { us: "9", uk: "8", eu: "42", cm: "27.0" },
      { us: "10", uk: "9", eu: "43", cm: "28.0" },
      { us: "11", uk: "10", eu: "44", cm: "29.0" },
      { us: "12", uk: "11", eu: "45", cm: "30.0" }
    ]
  }
};

export const mockReviews = [
  {
    id: "review-1",
    author: "Mike Johnson",
    rating: 5,
    title: "Perfect classic sneaker",
    content: "These are exactly what I expected. The quality is top-notch and they fit perfectly. The leather feels premium and the colorway is iconic.",
    date: "2024-01-15",
    verified: true
  },
  {
    id: "review-2",
    author: "Sarah Chen",
    rating: 4,
    title: "Great shoe, runs slightly large",
    content: "Love the look and feel of these Jordans. Only complaint is they run about half a size large, so definitely consider sizing down.",
    date: "2024-01-10",
    verified: true
  },
  {
    id: "review-3",
    author: "Alex Rodriguez",
    rating: 5,
    title: "Worth every penny",
    content: "Been wearing Jordans for years and these live up to the hype. Comfortable, stylish, and built to last. Highly recommend!",
    date: "2024-01-08",
    verified: false
  }
];

export const allProducts = [
  // Air Jordan 1 (main product)
  mockProduct,
  
  // Air Jordan 4 Retro
  {
    id: "air-jordan-4-retro",
    slug: "air-jordan-4-retro",
    name: "Air Jordan 4 Retro",
    subtitle: "Timeless Basketball Icon",
    description: "The Air Jordan 4 Retro brings back the iconic silhouette with premium materials and classic details. Features mesh panels, visible Air cushioning, and the signature plastic wing eyelets.",
    brand: "Jordan",
    category: "shoes",
    originalPrice: 220,
    salePrice: 200,
    currency: "USD",
    rating: 4.7,
    reviewCount: 1856,
    images: [
      {
        id: "aj4-img-1",
        url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop",
        alt: "Air Jordan 4 Retro - Front View",
        type: "image"
      },
      {
        id: "aj4-img-2",
        url: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=800&fit=crop",
        alt: "Air Jordan 4 Retro - Side Profile",
        type: "image"
      },
      {
        id: "aj4-img-3",
        url: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=800&fit=crop",
        alt: "Air Jordan 4 Retro - Back View",
        type: "image"
      },
      {
        id: "aj4-img-4",
        url: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=800&h=800&fit=crop",
        alt: "Air Jordan 4 Retro - Detail Shot",
        type: "image"
      }
    ],
    variants: {
      colors: [
        { id: "white-cement", name: "White Cement", hex: "#F5F5F5", images: ["aj4-img-1", "aj4-img-2", "aj4-img-3", "aj4-img-4"] },
        { id: "black-cement", name: "Black Cement", hex: "#2C2C2C", images: ["aj4-img-1", "aj4-img-2", "aj4-img-3", "aj4-img-4"] },
        { id: "fire-red", name: "Fire Red", hex: "#DC143C", images: ["aj4-img-1", "aj4-img-2", "aj4-img-3", "aj4-img-4"] }
      ],
      sizes: [
        { id: "7", name: "7", us: "7", uk: "6", eu: "40" },
        { id: "8", name: "8", us: "8", uk: "7", eu: "41" },
        { id: "9", name: "9", us: "9", uk: "8", eu: "42" },
        { id: "10", name: "10", us: "10", uk: "9", eu: "43" },
        { id: "11", name: "11", us: "11", uk: "10", eu: "44" },
        { id: "12", name: "12", us: "12", uk: "11", eu: "45" }
      ]
    },
    skus: [
      { id: "white-cement-9", colorId: "white-cement", sizeId: "9", stock: 8, price: 200 },
      { id: "white-cement-10", colorId: "white-cement", sizeId: "10", stock: 5, price: 200 },
      { id: "black-cement-9", colorId: "black-cement", sizeId: "9", stock: 3, price: 200 },
      { id: "fire-red-10", colorId: "fire-red", sizeId: "10", stock: 12, price: 200 }
    ],
    features: [
      "Mesh and leather upper",
      "Visible Air-Sole unit",
      "Plastic wing eyelets",
      "Rubber outsole with herringbone pattern"
    ],
    sizeGuide: mockProduct.sizeGuide
  },

  // Air Jordan 11 Retro
  {
    id: "air-jordan-11-retro",
    slug: "air-jordan-11-retro",
    name: "Air Jordan 11 Retro",
    subtitle: "Legendary Performance",
    description: "The Air Jordan 11 Retro is a true icon featuring patent leather, carbon fiber, and premium materials. This legendary silhouette delivers both style and performance.",
    brand: "Jordan",
    category: "shoes",
    originalPrice: 220,
    currency: "USD",
    rating: 4.9,
    reviewCount: 3241,
    images: [
      {
        id: "aj11-img-1",
        url: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=800&h=800&fit=crop",
        alt: "Air Jordan 11 Retro - Front View",
        type: "image"
      },
      {
        id: "aj11-img-2",
        url: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=800&fit=crop",
        alt: "Air Jordan 11 Retro - Side View",
        type: "image"
      },
      {
        id: "aj11-img-3",
        url: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=800&fit=crop",
        alt: "Air Jordan 11 Retro - Back View",
        type: "image"
      },
      {
        id: "aj11-img-4",
        url: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=800&fit=crop",
        alt: "Air Jordan 11 Retro - Detail View",
        type: "image"
      }
    ],
    variants: {
      colors: [
        { id: "concord", name: "Concord", hex: "#FFFFFF", images: ["aj11-img-1", "aj11-img-2", "aj11-img-3", "aj11-img-4"] },
        { id: "bred", name: "Bred", hex: "#000000", images: ["aj11-img-1", "aj11-img-2", "aj11-img-3", "aj11-img-4"] }
      ],
      sizes: [
        { id: "7", name: "7", us: "7", uk: "6", eu: "40" },
        { id: "8", name: "8", us: "8", uk: "7", eu: "41" },
        { id: "9", name: "9", us: "9", uk: "8", eu: "42" },
        { id: "10", name: "10", us: "10", uk: "9", eu: "43" },
        { id: "11", name: "11", us: "11", uk: "10", eu: "44" },
        { id: "12", name: "12", us: "12", uk: "11", eu: "45" }
      ]
    },
    skus: [
      { id: "concord-9", colorId: "concord", sizeId: "9", stock: 15, price: 220 },
      { id: "concord-10", colorId: "concord", sizeId: "10", stock: 8, price: 220 },
      { id: "bred-9", colorId: "bred", sizeId: "9", stock: 6, price: 220 }
    ],
    features: [
      "Patent leather mudguard",
      "Carbon fiber spring plate",
      "Full-length Air-Sole unit",
      "Translucent rubber outsole"
    ],
    sizeGuide: mockProduct.sizeGuide
  },

  // Jordan Classic Cap
  {
    id: "jordan-cap-classic",
    slug: "jordan-cap-classic",
    name: "Jordan Classic Cap",
    subtitle: "Iconic Headwear",
    description: "The Jordan Classic Cap features the iconic Jumpman logo and premium construction. Perfect for completing your Jordan look with authentic style.",
    brand: "Jordan",
    category: "caps",
    originalPrice: 35,
    currency: "USD",
    rating: 4.5,
    reviewCount: 892,
    images: [
      {
        id: "cap-img-1",
        url: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&h=800&fit=crop",
        alt: "Jordan Classic Cap - Front View",
        type: "image"
      },
      {
        id: "cap-img-2",
        url: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&h=800&fit=crop",
        alt: "Jordan Classic Cap - Side View",
        type: "image"
      },
      {
        id: "cap-img-3",
        url: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&h=800&fit=crop",
        alt: "Jordan Classic Cap - Back View",
        type: "image"
      }
    ],
    variants: {
      colors: [
        { id: "black", name: "Black", hex: "#000000", images: ["cap-img-1", "cap-img-2", "cap-img-3"] },
        { id: "red", name: "Red", hex: "#E31E24", images: ["cap-img-1", "cap-img-2", "cap-img-3"] },
        { id: "white", name: "White", hex: "#FFFFFF", images: ["cap-img-1", "cap-img-2", "cap-img-3"] }
      ],
      sizes: [
        { id: "onesize", name: "One Size", us: "One Size", uk: "One Size", eu: "One Size" }
      ]
    },
    skus: [
      { id: "black-onesize", colorId: "black", sizeId: "onesize", stock: 25, price: 35 },
      { id: "red-onesize", colorId: "red", sizeId: "onesize", stock: 18, price: 35 },
      { id: "white-onesize", colorId: "white", sizeId: "onesize", stock: 12, price: 35 }
    ],
    features: [
      "Embroidered Jumpman logo",
      "Adjustable snapback closure",
      "Cotton twill construction",
      "Flat brim design"
    ],
    sizeGuide: {
      title: "Cap Sizing Guide",
      description: "This cap features an adjustable snapback closure for a comfortable fit.",
      chart: [
        { us: "One Size", uk: "One Size", eu: "One Size", cm: "56-60" }
      ]
    }
  },

  // Jordan Essential T-Shirt
  {
    id: "jordan-tee-essential",
    slug: "jordan-tee-essential",
    name: "Jordan Essential T-Shirt",
    subtitle: "Everyday Comfort",
    description: "The Jordan Essential T-Shirt combines comfort with iconic style. Made from premium cotton with the classic Jumpman logo for everyday wear.",
    brand: "Jordan",
    category: "tshirts",
    originalPrice: 40,
    currency: "USD",
    rating: 4.6,
    reviewCount: 1247,
    images: [
      {
        id: "tee-img-1",
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop",
        alt: "Jordan Essential T-Shirt - Front View",
        type: "image"
      },
      {
        id: "tee-img-2",
        url: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=800&fit=crop",
        alt: "Jordan Essential T-Shirt - Back View",
        type: "image"
      },
      {
        id: "tee-img-3",
        url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&fit=crop",
        alt: "Jordan Essential T-Shirt - Detail View",
        type: "image"
      }
    ],
    variants: {
      colors: [
        { id: "black", name: "Black", hex: "#000000", images: ["tee-img-1", "tee-img-2", "tee-img-3"] },
        { id: "white", name: "White", hex: "#FFFFFF", images: ["tee-img-1", "tee-img-2", "tee-img-3"] },
        { id: "red", name: "Red", hex: "#E31E24", images: ["tee-img-1", "tee-img-2", "tee-img-3"] }
      ],
      sizes: [
        { id: "s", name: "S", us: "S", uk: "S", eu: "S" },
        { id: "m", name: "M", us: "M", uk: "M", eu: "M" },
        { id: "l", name: "L", us: "L", uk: "L", eu: "L" },
        { id: "xl", name: "XL", us: "XL", uk: "XL", eu: "XL" },
        { id: "xxl", name: "XXL", us: "XXL", uk: "XXL", eu: "XXL" }
      ]
    },
    skus: [
      { id: "black-m", colorId: "black", sizeId: "m", stock: 30, price: 40 },
      { id: "black-l", colorId: "black", sizeId: "l", stock: 25, price: 40 },
      { id: "white-m", colorId: "white", sizeId: "m", stock: 20, price: 40 },
      { id: "white-l", colorId: "white", sizeId: "l", stock: 15, price: 40 },
      { id: "red-m", colorId: "red", sizeId: "m", stock: 18, price: 40 }
    ],
    features: [
      "100% premium cotton",
      "Classic Jumpman logo",
      "Comfortable regular fit",
      "Ribbed crew neckline"
    ],
    sizeGuide: {
      title: "T-Shirt Sizing Guide",
      description: "Our t-shirts have a regular fit. If you prefer a looser fit, consider sizing up.",
      chart: [
        { us: "S", uk: "S", eu: "S", cm: "86-91" },
        { us: "M", uk: "M", eu: "M", cm: "91-96" },
        { us: "L", uk: "L", eu: "L", cm: "96-101" },
        { us: "XL", uk: "XL", eu: "XL", cm: "101-106" },
        { us: "XXL", uk: "XXL", eu: "XXL", cm: "106-111" }
      ]
    }
  }
];

// Helper functions
export const getAllProducts = () => allProducts;

export const getProductBySlug = (slug) => {
  return allProducts.find(product => product.slug === slug);
};

export const getProductsByCategory = (category) => {
  return allProducts.filter(product => product.category === category);
};

export const relatedProducts = allProducts.slice(1, 5);
