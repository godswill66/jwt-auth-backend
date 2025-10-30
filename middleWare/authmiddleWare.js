const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401).json({ error: "Access denied"})// Unauthorized

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403).json({error: "invalid token"}); // Forbidden
    req.user = user;
    next();
  });
  }

  
  module.exports = authenticateToken;