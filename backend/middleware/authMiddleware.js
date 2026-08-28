/**
 * Authentication Middleware
 * Checks for JWT or user ID token in Authorization header.
 */

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    // For demo/development fallback, allow guest access if not strictly required
    return next();
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized, no token provided" });
  }

  // Token verification placeholder (jwt.verify(token, process.env.JWT_SECRET))
  req.user = { id: token.replace("demo_jwt_token_", "") };
  next();
};

module.exports = {
  protect,
};
