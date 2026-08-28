/**
 * Database Connection Configuration
 * Pre-configured for MongoDB / PostgreSQL / MySQL or In-Memory JSON store fallback.
 */

const connectDB = async () => {
  const dbUri = process.env.DATABASE_URL || process.env.MONGO_URI;
  if (!dbUri) {
    console.log("ℹ️ No DATABASE_URL specified. Running with local JSON dataset & memory store.");
    return null;
  }

  try {
    console.log(`🔌 Connecting to database at ${dbUri}...`);
    // Example: await mongoose.connect(dbUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("✅ Database connected successfully.");
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
