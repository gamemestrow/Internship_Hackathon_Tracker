const express = require("express");
const requireAdmin = require("../middleware/allowToOrganiserMiddleware");

const router = express.Router();

router.post("/organize", requireAdmin, (req, res) => {
    res.status(200).json({ authenticated: true, message: "You are allowed to organize events" });
});

module.exports = router;