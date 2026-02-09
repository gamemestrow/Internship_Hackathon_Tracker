const express = require("express");
const router = express.Router();
const {isUserExist} = require("../middleware/isUserExistMiddleware");
const { getOneUserController, updateUserController, deleteUserController, createProfileController } = require("../controller/userController");


router.put("/update/:id", isUserExist, updateUserController);
router.delete("/deleteuser/:id", isUserExist, deleteUserController);
router.get("/", getOneUserController);
router.post("/create", createProfileController);



module.exports = router;