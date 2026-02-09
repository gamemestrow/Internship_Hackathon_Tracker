import { useEffect, useState } from "react";
import api from "../api";
import { TextField, Button, MenuItem } from "@mui/material";

const UpdateProfile = ({ userId }) => {
  const [formData, setFormData] = useState({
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
});

  // 1️⃣ Fetch existing profile
  useEffect(() => {
    if (!userId) return;
    api
      .get(`/api/v1/profile/${userId}`)
      .then((res) => {
        const user = res.data;

        setFormData({
          name: user.name || "",
          email: user.email || "",
          role: user.role || "student",
          profilePhoto: user.profilePhoto || "",
          location: user.location || "",
          bio: user.bio || "",

          college: user.education?.college || "",
          degree: user.education?.degree || "",
          branch: user.education?.branch || "",
          graduationYear: user.education?.graduationYear || "",
          cgpa: user.education?.cgpa || "",

          skills: user.skills?.join(", ") || "",

          projects: user.projects?.length
            ? user.projects.map(p => ({
                title: p.title,
                description: p.description,
                techStack: p.techStack.join(", "),
                githubLink: p.githubLink,
                liveLink: p.liveLink
              }))
            : [
                {
                  title: "",
                  description: "",
                  techStack: "",
                  githubLink: "",
                  liveLink: ""
                }
              ]
        });
      })
      .catch((err) => console.error(err));
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProjectChange = (index, e) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[index][e.target.name] = e.target.value;
    setFormData({ ...formData, projects: updatedProjects });
  };

  const addProject = () => {
    setFormData({
      ...formData,
      projects: [
        ...formData.projects,
        {
          title: "",
          description: "",
          techStack: "",
          githubLink: "",
          liveLink: ""
        }
      ]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      role: formData.role,
      profilePhoto: formData.profilePhoto,
      location: formData.location,
      bio: formData.bio,

      education: {
        college: formData.college,
        degree: formData.degree,
        branch: formData.branch,
        graduationYear: Number(formData.graduationYear),
        cgpa: formData.cgpa
      },

      skills: formData.skills.split(",").map(s => s.trim()),

      projects: formData.projects.map(p => ({
        title: p.title,
        description: p.description,
        techStack: p.techStack.split(",").map(t => t.trim()),
        githubLink: p.githubLink,
        liveLink: p.liveLink
      }))
    };

    try {
      await api.put(`/api/v1/profile/update/${userId}`, payload);
      alert("Profile updated successfully");
    } catch (err) {
      console.error(err);
      alert("Error updating profile");
    }
  };

  // if (!formData) {
  //   return (
  //     <div className="min-h-screen bg-black text-white flex items-center justify-center">
  //       Loading profile...
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-700 rounded-lg p-6 space-y-8"
      >
        <h1 className="text-2xl font-semibold text-white">
          Update Profile
        </h1>

        {/* BASIC DETAILS */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-200">Basic Details</h2>
          <div className="grid grid-cols-2 gap-3">
            <TextField size="small" label="Full Name" name="name" value={formData.name} fullWidth onChange={handleChange} />
            <TextField size="small" label="Email" value={formData.email} disabled fullWidth />
          </div>

          <TextField
            size="small"
            select
            label="Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="student">Student</MenuItem>
            <MenuItem value="recruiter">Recruiter</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>

          <TextField size="small" label="Profile Photo URL" name="profilePhoto" value={formData.profilePhoto} fullWidth onChange={handleChange} />
          <div className="grid grid-cols-2 gap-3">
            <TextField size="small" label="Location" name="location" value={formData.location} fullWidth onChange={handleChange} />
            <TextField size="small" label="Bio" name="bio" value={formData.bio} fullWidth onChange={handleChange} />
          </div>
        </section>

        {/* EDUCATION */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-200">Education</h2>
          <div className="grid grid-cols-2 gap-3">
            <TextField size="small" label="College" name="college" value={formData.college} fullWidth onChange={handleChange} />
            <TextField size="small" label="Degree" name="degree" value={formData.degree} fullWidth onChange={handleChange} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <TextField size="small" label="Branch" name="branch" value={formData.branch} fullWidth onChange={handleChange} />
            <TextField size="small" label="Graduation Year" name="graduationYear" value={formData.graduationYear} fullWidth onChange={handleChange} />
          </div>
          <TextField size="small" label="CGPA" name="cgpa" value={formData.cgpa} fullWidth onChange={handleChange} />
        </section>

        {/* SKILLS */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-200">Skills</h2>
          <TextField
            size="small"
            label="Skills (comma separated)"
            name="skills"
            value={formData.skills}
            fullWidth
            onChange={handleChange}
          />
        </section>

        {/* PROJECTS */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-200">Projects</h2>
          {formData.projects.map((project, index) => (
            <div
              key={index}
              className="border border-zinc-700 rounded-lg p-3 space-y-3"
            >
              <TextField size="small" label="Project Title" name="title" value={project.title} fullWidth onChange={(e) => handleProjectChange(index, e)} />
              <TextField size="small" label="Description" name="description" value={project.description} fullWidth multiline rows={2} onChange={(e) => handleProjectChange(index, e)} />
              <div className="grid grid-cols-2 gap-3">
                <TextField size="small" label="Tech Stack (comma separated)" name="techStack" value={project.techStack} fullWidth onChange={(e) => handleProjectChange(index, e)} />
                <TextField size="small" label="GitHub Link" name="githubLink" value={project.githubLink} fullWidth onChange={(e) => handleProjectChange(index, e)} />
              </div>
              <TextField size="small" label="Live Link" name="liveLink" value={project.liveLink} fullWidth onChange={(e) => handleProjectChange(index, e)} />
            </div>
          ))}

          <Button size="small" variant="outlined" onClick={addProject}>
            + Add Project
          </Button>
        </section>

        <Button type="submit" variant="contained" fullWidth size="small">
          Update Profile
        </Button>
      </form>
    </div>
  );
};

export default UpdateProfile;
