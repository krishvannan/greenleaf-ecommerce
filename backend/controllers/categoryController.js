const productService = require("../services/productService");

const CATEGORIES = [
  {
    id: "flowering-plants",
    name: "Flowering Plants",
    slug: "flowering-plants",
    description: "Vibrant blossoms and fragrant flowers that elevate living spaces.",
    image: "assets/images/categories/flowering.jpg",
  },
  {
    id: "indoor-plants",
    name: "Indoor Plants",
    slug: "indoor-plants",
    description: "Lush botanical statement greenery for rooms, desks, and offices.",
    image: "assets/images/categories/indoor.jpg",
  },
  {
    id: "outdoor-plants",
    name: "Outdoor Plants",
    slug: "outdoor-plants",
    description: "Hardy, resilient outdoor varieties for balconies, gardens, and patios.",
    image: "assets/images/categories/outdoor.jpg",
  },
  {
    id: "succulents",
    name: "Succulents",
    slug: "succulents",
    description: "Low-water architectural wonders with thick sculptural foliage.",
    image: "assets/images/categories/succulents.jpg",
  },
];

const getAllCategories = (req, res) => {
  const products = productService.getProducts();
  const categoriesWithCounts = CATEGORIES.map((cat) => ({
    ...cat,
    itemCount: products.filter((p) => p.categorySlug === cat.slug).length,
  }));
  res.json({ success: true, data: categoriesWithCounts });
};

const getCategoryBySlug = (req, res) => {
  const slug = req.params.slug.toLowerCase();
  const category = CATEGORIES.find((c) => c.slug === slug || c.id === slug);
  if (!category) {
    return res.status(404).json({ success: false, message: "Category not found" });
  }
  const products = productService.getProductsByCategory(slug);
  res.json({ success: true, data: { ...category, products } });
};

module.exports = {
  getAllCategories,
  getCategoryBySlug,
};
