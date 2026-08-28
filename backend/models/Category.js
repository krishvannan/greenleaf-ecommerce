/**
 * Category Model Definition
 */

const CategorySchema = {
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  slug: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  itemCount: { type: Number, default: 0 }
};

module.exports = CategorySchema;
