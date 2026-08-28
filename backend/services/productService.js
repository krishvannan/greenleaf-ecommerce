const fs = require("fs");
const path = require("path");

const productsFilePath = path.join(__dirname, "../data/products.json");

const getProducts = () => {
  try {
    const data = fs.readFileSync(productsFilePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading products.json:", error);
    return [];
  }
};

const getProductById = (id) => {
  const products = getProducts();
  return products.find((p) => p.id === String(id) || p.slug === String(id));
};

const getProductsByCategory = (categorySlug) => {
  const products = getProducts();
  return products.filter(
    (p) =>
      p.categorySlug === categorySlug.toLowerCase() ||
      p.category.toLowerCase() === categorySlug.toLowerCase()
  );
};

module.exports = {
  getProducts,
  getProductById,
  getProductsByCategory,
};
