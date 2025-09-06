const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    // Tokens are usually sent in Authorization header: "Bearer <token>"
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; 

    if (!token) {
      return res.status(401).json({ message: "Access Denied. No Token Provided" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mySecretKey");
    req.user = decoded; // attach decoded user data to req

    // console.log("asdfasdfd",req.user);
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or Expired Token" });
  }
};

module.exports = auth;
