import jwt from "jsonwebtoken"

export const auth = (req, res, next) => {
  console.log("AUTH HEADER RECEIVED:", req.headers.authorization);   // ✅ ADD THIS

  let token = req.headers.authorization;

  if (!token) {
    console.log("NO TOKEN RECEIVED");  // ✅ ADD THIS
    return res.status(401).json({ msg: "No token" });
  }

  if (token.startsWith && token.toLowerCase().startsWith("bearer ")) {
    token = token.split(" ")[1];
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log("TOKEN DECODED:", decoded);  
    next();
  } catch (err) {
    console.log("TOKEN ERROR:", err.message);  
    return res.status(401).json({ msg: "Invalid token" });
  }
};
