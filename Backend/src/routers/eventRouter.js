const express = require("express");
const { createEventController } = require("../controller/eventController");
const router = express.Router();

// router.get("/events");
router.post("/organize", createEventController);
// router.put("/events/:id");
// router.delete("/events/:id");

module.exports = router;