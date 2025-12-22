import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  // Get token from cookies
  const token = req.cookies.token; // <-- "token" is the cookie name
    
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role }
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};
