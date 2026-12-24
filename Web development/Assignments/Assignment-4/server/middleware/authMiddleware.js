const jwt = require("jsonwebtoken");

// Middleware checks whether the user has a valid JWT in the Authorization header.
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Expect header format: "Bearer <token>"
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Access denied. No token provided."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
};

module.exports = authMiddleware;
