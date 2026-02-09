const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: [String],
  githubLink: String,
  liveLink: String,
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      enum: ["student", "admin", "recruiter"],
      default: "student",
    },

    // Basic Details
    profilePhoto: String,
    location: String,
    bio: String,

    // Education
    education: {
      college: String,
      degree: String,
      branch: String,
      graduationYear: Number,
      cgpa: String,
    },

    // Skills
    skills: [String],

    // Projects
    projects: [projectSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserProfile", userSchema);
