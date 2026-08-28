/**
 * GreenLeaf Plant Shop — Backend API Server
 */

const express = require("express");
const path = require("path");
const cors = require("cors");
const connectDB = require("./config/database");

// Route handlers
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const cartRoutes = require("./routes/cartRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Middleware
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Database connection
connectDB();

// Core Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend assets from both root and /frontend paths
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));
app.use("/frontend", express.static(frontendPath));
app.use("/assets", express.static(path.join(frontendPath, "assets")));

// Explicit root and index.html routes
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.get("/index.html", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// API Route Endpoints
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "GreenLeaf Botanical API",
  });
});

// SPA / Static fallback handler for non-API routes
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }
  const requestedFile = path.join(frontendPath, req.path);
  res.sendFile(requestedFile, (err) => {
    if (err) {
      res.sendFile(path.join(frontendPath, "index.html"));
    }
  });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`🌿 GreenLeaf API Server running on port ${PORT}`);
    console.log(`🚀 Open in Browser: http://localhost:${PORT}`);
  });
}

module.exports = app;
