/**
 * Product Model Definition
 * Defines botanical plant schema ready for ORM/ODM (Mongoose/Sequelize/Prisma).
 */

const ProductSchema = {
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  slug: { type: String, required: true },
  category: { type: String, required: true },
  categorySlug: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, required: true },
  rating: { type: Number, default: 5.0 },
  reviews: { type: Number, default: 0 },
  care: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
  sunlight: { type: String, required: true },
  water: { type: String, required: true },
  size: { type: String, enum: ["Small", "Medium", "Large"], default: "Medium" },
  short: { type: String, required: true },
  description: { type: String, required: true },
  benefits: { type: String },
  stock: { type: Number, default: 10 },
  image: { type: String, required: true },
  images: {
    main: { type: String, required: true },
    gallery: [{ type: String }]
  },
  createdAt: { type: Date, default: Date.now }
};

module.exports = ProductSchema;
