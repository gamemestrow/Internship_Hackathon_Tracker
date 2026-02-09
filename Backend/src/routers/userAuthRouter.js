const express = require("express");
const router = express.Router();
const {isUserExist} = require("../middleware/isUserExistMiddleware");
const { registerController,loginController } = require("../controller/authController");

router.post("/registeruser", isUserExist, registerController);
router.post("/loginuser", loginController);


module.exports = router;