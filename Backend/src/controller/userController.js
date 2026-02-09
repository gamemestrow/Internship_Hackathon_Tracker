
const userProfileModel = require("../model/userProfileModel");

const updateUserController = async (req, res) => {
    try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Profile updated successfully",
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const deleteUserController = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            res.status(400).json({ message: "No id found" });
        }

        const user = await userProfileModel.findByIdAAndDelete(id);

        if (!user) {
            res.status(404).json({ message: "User not found" });
        }

        res.status(201).json({
            message: "User Deleted successfully",
            success: true,
        });
    } catch (error) {
        res.status(500).json({ error: error.message, success: false });
    }
};


const getOneUserController = async (req, res) => {
    try {
        const user = await userProfileModel.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};



const createProfileController = async (req, res) => {
  try {
    const {
      name,
      email,
      role,
      profilePhoto,
      location,
      bio,
      education,
      skills,
      projects
    } = req.body;

    // Required field check
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    // Prevent duplicate users
    const existingUser = await userProfileModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const user = await userProfileModel.create({
      name,
      email,
      role,
      profilePhoto,
      location,
      bio,
      education,
      skills,
      projects
    });

    res.status(201).json({
      message: "User profile created successfully",
      user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};






module.exports = {
    updateUserController,
    deleteUserController,
    getOneUserController,
    createProfileController
}