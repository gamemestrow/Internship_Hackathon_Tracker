import { useEffect, useState } from "react";
import api from "../api";
import { Button } from "@mui/material";


const Profile = () => {
  const [profile, setProfile] = useState({
  "_id": "65f1c9a7b2d4e9a123456789",
  "name": "Aarav Sharma",
  "email": "aarav.sharma@example.com",
  "role": "student",
  "profilePhoto": "https://randomuser.me/api/portraits/men/32.jpg",
  "location": "Bengaluru, India",
  "bio": "MERN Stack Developer | Passionate about building clean and scalable web applications",

  "education": {
    "college": "ABC Institute of Technology",
    "degree": "B.Tech",
    "branch": "Computer Science Engineering",
    "graduationYear": 2026,
    "cgpa": "8.4"
  },

  "skills": [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Tailwind CSS",
    "Git",
    "REST APIs"
  ],

  "projects": [
    {
      "title": "Internship Finder Platform",
      "description": "A MERN-based platform where students can apply for internships and recruiters can post opportunities.",
      "techStack": ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      "githubLink": "https://github.com/aaravsharma/internship-finder",
      "liveLink": "https://internship-finder.vercel.app"
    },
    {
      "title": "Blog CMS",
      "description": "Role-based blog content management system with admin and user access.",
      "techStack": ["React", "JWT", "Node.js", "MongoDB"],
      "githubLink": "https://github.com/aaravsharma/blog-cms",
      "liveLink": ""
    },
    {
      "title": "Recipe Finder App",
      "description": "Search and filter recipes using a public API with a clean UI.",
      "techStack": ["React", "API Integration", "Tailwind CSS"],
      "githubLink": "https://github.com/aaravsharma/recipe-finder",
      "liveLink": "https://recipe-finder.vercel.app"
    }
  ],

  "createdAt": "2025-02-01T10:20:30.000Z",
  "updatedAt": "2025-02-08T08:15:45.000Z"
}
);

  useEffect(() => {
    api
      .get("/api/v1/profile")
      .then((res) => setProfile(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen text-white flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen  border border-zinc-700 text-white px-4 py-10">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* BASIC DETAILS */}
        <div className=" rounded-lg p-6">
          <div className="flex items-center gap-5">
            <img
              src={profile.profilePhoto || "https://via.placeholder.com/100"}
              alt="profile"
              className="w-24 h-24 rounded-full object-cover border border-zinc-600"
            />

            <div>
              <h1 className="text-2xl font-semibold">{profile.name}</h1>
              <p className="text-zinc-400 mt-1">{profile.bio}</p>
              <p className="text-sm text-zinc-500 mt-1">
                {profile.location}
              </p>
            </div>
          </div>
        </div>

        {/* EDUCATION */}
        <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 border-b border-zinc-700 pb-2">
            Education
          </h2>

          <div className="space-y-2 text-zinc-300">
            <p><span className="text-white">College:</span> {profile.education.college}</p>
            <p><span className="text-white">Degree:</span> {profile.education.degree}</p>
            <p><span className="text-white">Branch:</span> {profile.education.branch}</p>
            <p><span className="text-white">Graduation Year:</span> {profile.education.graduationYear}</p>
            <p><span className="text-white">CGPA:</span> {profile.education.cgpa}</p>
          </div>
        </div>

        {/* SKILLS */}
        <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 border-b border-zinc-700 pb-2">
            Skills
          </h2>

          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill, index) => (
              <span
                key={index}
                className="border border-zinc-600 px-3 py-1 rounded-full text-sm text-zinc-200 hover:bg-white hover:text-black transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 border-b border-zinc-700 pb-2">
            Projects
          </h2>

          {profile.projects.length === 0 && (
            <p className="text-zinc-500">No projects added yet.</p>
          )}

          {profile.projects.map((project, index) => (
            <div
              key={index}
              className="border border-zinc-700 rounded-lg p-4 mb-4 hover:bg-zinc-800 transition"
            >
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="text-zinc-400 mt-1">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="border border-zinc-600 px-2 py-1 rounded text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-3 text-sm">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    className="text-white hover:underline"
                  >
                    GitHub
                  </a>
                )}
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    className="text-white hover:underline"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>


      </div>
      
        {/* ACTION BUTTONS */}
        <div className="flex gap-4 mt-8 justify-end">
          <Button
            variant="outlined"
            sx={{
              borderColor: "#fff",
              color: "#fff",
              textTransform: "none",
              fontSize: "1rem",
              padding: "10px 24px",
              height: "40px",
              border: "1px solid #3f3f46",
              "&:hover": {
                borderColor: "#fff",
                backgroundColor: "#fff",
                color: "#000",
              },
            }}
          >
            Update Profile
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#000",
              color: "#fff",
              textTransform: "none",
              fontSize: "1rem",
              padding: "10px 24px",
              border: "1px solid #3f3f46",
              height: "40px",
              "&:hover": {
                backgroundColor: "red",
                color: "white",
              },
            }}
          >
            Delete Profile
          </Button>
        </div>
    </div>
  );
};

export default Profile;
