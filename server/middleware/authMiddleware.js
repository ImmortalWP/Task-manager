const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  // Get token from headers
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id; // store user id in request
    next(); // call next middleware / route
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};

module.exports = auth;
 