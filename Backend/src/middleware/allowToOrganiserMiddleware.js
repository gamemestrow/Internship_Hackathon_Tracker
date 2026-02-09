const jwt = require("jsonwebtoken");

const requireAdmin = (req,res,next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, "secret");
    if (decoded.role !== "organiser") {
        return res.status(403).json({ message: "Forbidden" });
    }

    req.user = decoded;
    next();
}

module.exports = requireAdmin;