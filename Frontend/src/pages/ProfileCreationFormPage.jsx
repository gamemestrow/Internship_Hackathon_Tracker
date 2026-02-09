import { useState } from "react";
import api from "../api";
import { TextField, Button, MenuItem } from "@mui/material";

const CreateUserProfile = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		role: "student",
		profilePhoto: "",
		location: "",
		bio: "",
		college: "",
		degree: "",
		branch: "",
		graduationYear: "",
		cgpa: "",
		skills: "",
		projects: [
			{
				title: "",
				description: "",
				techStack: "",
				githubLink: "",
				liveLink: ""
			}
		]
	});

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
			email: formData.email,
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
			await api.post("/api/v1/profile/create", payload);
			alert("Profile created successfully");
		} catch (err) {
			console.error(err);
			alert("Error creating profile");
		}
	};

	return (
		<div className="min-h-screen px-4 py-10">
			<form
				onSubmit={handleSubmit}
				className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-700 rounded-lg p-6 space-y-8"
			>
				<h1 className="text-2xl font-semibold text-white">
					Create User Profile
				</h1>

				{/* BASIC DETAILS */}
				<section className="space-y-3">
					<h2 className="text-lg font-semibold text-zinc-200">Basic Details</h2>
					<div className="grid grid-cols-2 gap-3">
						<TextField size="small" label="Full Name" name="name" fullWidth onChange={handleChange} />
						<TextField size="small" label="Email" name="email" fullWidth onChange={handleChange} />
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

					<TextField size="small" label="Profile Photo URL" name="profilePhoto" fullWidth onChange={handleChange} />
					<div className="grid grid-cols-2 gap-3">
						<TextField size="small" label="Location" name="location" fullWidth onChange={handleChange} />
						<TextField size="small" label="Bio" name="bio" fullWidth onChange={handleChange} />
					</div>
				</section>

				{/* EDUCATION */}
				<section className="space-y-3">
					<h2 className="text-lg font-semibold text-zinc-200">Education</h2>
					<div className="grid grid-cols-2 gap-3">
						<TextField size="small" label="College" name="college" fullWidth onChange={handleChange} />
						<TextField size="small" label="Degree" name="degree" fullWidth onChange={handleChange} />
					</div>
					<div className="grid grid-cols-2 gap-3">
						<TextField size="small" label="Branch" name="branch" fullWidth onChange={handleChange} />
						<TextField size="small" label="Graduation Year" name="graduationYear" fullWidth onChange={handleChange} />
					</div>
					<TextField size="small" label="CGPA" name="cgpa" fullWidth onChange={handleChange} />
				</section>

				{/* SKILLS */}
				<section className="space-y-3">
					<h2 className="text-lg font-semibold text-zinc-200">Skills</h2>
					<TextField
						size="small"
						label="Skills (comma separated)"
						name="skills"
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
							<TextField size="small" label="Project Title" name="title" fullWidth onChange={(e) => handleProjectChange(index, e)} />
							<TextField size="small" label="Description" name="description" fullWidth multiline rows={2} onChange={(e) => handleProjectChange(index, e)} />
							<div className="grid grid-cols-2 gap-3">
								<TextField size="small" label="Tech Stack (comma separated)" name="techStack" fullWidth onChange={(e) => handleProjectChange(index, e)} />
								<TextField size="small" label="GitHub Link" name="githubLink" fullWidth onChange={(e) => handleProjectChange(index, e)} />
							</div>
							<TextField size="small" label="Live Link" name="liveLink" fullWidth onChange={(e) => handleProjectChange(index, e)} />
						</div>
					))}

					<Button size="small" variant="outlined" onClick={addProject}>
						+ Add Project
					</Button>
				</section>

				<Button type="submit" variant="contained" fullWidth size="small">
					Create Profile
				</Button>
			</form>
		</div>
	);
};

export default CreateUserProfile;
