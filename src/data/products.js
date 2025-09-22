import { allProducts, getAllProducts, getProductBySlug, getProductsByCategory } from './mockProduct';

export { allProducts, getAllProducts, getProductBySlug, getProductsByCategory };

// Convert products for home page display with proper image handling
const convertProductForDisplay = (product) => ({
  ...product,
  images: product.images || [{ url: '/red-jordan/main-image.png', alt: product.name }],
  price: product.salePrice ? `$${product.salePrice}` : `$${product.originalPrice}`,
  originalPrice: product.salePrice ? `$${product.originalPrice}` : null
});

export const products = {
  shoes: allProducts.filter(p => p.category === 'shoes').map(convertProductForDisplay),
  caps: allProducts.filter(p => p.category === 'caps').map(convertProductForDisplay),
  tshirts: allProducts.filter(p => p.category === 'tshirts').map(convertProductForDisplay)
};

export const categories = {
  shoes: {
    title: "Jordan Shoes",
    description: "Discover the complete collection of authentic Jordan sneakers. From classic retros to modern releases.",
    icon: "👟"
  },
  caps: {
    title: "Jordan Caps",
    description: "Complete your Jordan look with our premium collection of caps and headwear.",
    icon: "🧢"
  },
  tshirts: {
    title: "Jordan T-Shirts",
    description: "Express your Jordan passion with our comfortable and stylish t-shirt collection.",
    icon: "👕"
  }
};

export const featuredProducts = allProducts.slice(0, 4).map(convertProductForDisplay);