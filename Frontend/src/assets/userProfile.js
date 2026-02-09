const dummyUsers = [
  {
    "name": "Ayush Kumar",
    "email": "ayush.kumar1@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=1",
    "location": "Ranchi, India",
    "bio": "MERN stack developer and hackathon enthusiast.",
    "education": {
      "college": "BIT Mesra",
      "degree": "B.Tech",
      "branch": "Computer Science",
      "graduationYear": 2026,
      "cgpa": "8.4"
    },
    "skills": ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    "projects": [
      {
        "title": "Internship Portal",
        "description": "A platform to manage internships and hackathons.",
        "techStack": ["React", "Node.js", "MongoDB"],
        "githubLink": "https://github.com/ayush/internship-portal",
        "liveLink": "https://internship-portal.vercel.app"
      }
    ]
  },
  {
    "name": "Riya Sharma",
    "email": "riya.sharma@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=2",
    "location": "Delhi, India",
    "bio": "Frontend developer who loves clean UI.",
    "education": {
      "college": "Delhi University",
      "degree": "B.Sc",
      "branch": "Computer Science",
      "graduationYear": 2025,
      "cgpa": "8.1"
    },
    "skills": ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
    "projects": [
      {
        "title": "Portfolio Website",
        "description": "Personal portfolio with animations.",
        "techStack": ["React", "Tailwind"],
        "githubLink": "https://github.com/riya/portfolio",
        "liveLink": "https://riya.dev"
      }
    ]
  },
  {
    "name": "Aman Verma",
    "email": "aman.verma@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=3",
    "location": "Patna, India",
    "bio": "Backend-focused MERN developer.",
    "education": {
      "college": "IIT Patna",
      "degree": "B.Tech",
      "branch": "Information Technology",
      "graduationYear": 2026,
      "cgpa": "8.7"
    },
    "skills": ["Node.js", "Express", "MongoDB", "JWT"],
    "projects": [
      {
        "title": "Auth System",
        "description": "JWT-based authentication system.",
        "techStack": ["Node.js", "Express", "MongoDB"],
        "githubLink": "https://github.com/aman/auth-system",
        "liveLink": ""
      }
    ]
  },
  {
    "name": "Neha Singh",
    "email": "neha.singh@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=4",
    "location": "Lucknow, India",
    "bio": "UI/UX designer turned frontend dev.",
    "education": {
      "college": "AKTU",
      "degree": "B.Tech",
      "branch": "Computer Science",
      "graduationYear": 2025,
      "cgpa": "7.9"
    },
    "skills": ["Figma", "React", "CSS", "Framer Motion"],
    "projects": [
      {
        "title": "Design System",
        "description": "Reusable UI components.",
        "techStack": ["React", "CSS"],
        "githubLink": "https://github.com/neha/design-system",
        "liveLink": ""
      }
    ]
  },
  {
    "name": "Rohit Mehta",
    "email": "rohit.mehta@gmail.com",
    "role": "recruiter",
    "profilePhoto": "https://i.pravatar.cc/150?img=5",
    "location": "Bangalore, India",
    "bio": "Hiring tech talent for startups.",
    "education": {
      "college": "NMIMS",
      "degree": "MBA",
      "branch": "HR",
      "graduationYear": 2022,
      "cgpa": "8.0"
    },
    "skills": ["Hiring", "Talent Acquisition", "HR Management"],
    "projects": []
  },
  {
    "name": "Admin User",
    "email": "admin@platform.com",
    "role": "admin",
    "profilePhoto": "",
    "location": "India",
    "bio": "Platform administrator.",
    "education": {
      "college": "",
      "degree": "",
      "branch": "",
      "graduationYear": 0,
      "cgpa": ""
    },
    "skills": ["Platform Management", "Moderation"],
    "projects": []
  },

  {
    "name": "Kunal Raj",
    "email": "kunal.raj@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=6",
    "location": "Jamshedpur, India",
    "bio": "Competitive programmer and problem solver.",
    "education": {
      "college": "NIT Jamshedpur",
      "degree": "B.Tech",
      "branch": "CSE",
      "graduationYear": 2026,
      "cgpa": "9.0"
    },
    "skills": ["C++", "DSA", "JavaScript"],
    "projects": []
  },

  {
    "name": "Simran Kaur",
    "email": "simran.kaur@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=7",
    "location": "Chandigarh, India",
    "bio": "Aspiring full-stack developer.",
    "education": {
      "college": "PU Chandigarh",
      "degree": "BCA",
      "branch": "Computer Applications",
      "graduationYear": 2025,
      "cgpa": "8.3"
    },
    "skills": ["React", "Node.js", "MongoDB"],
    "projects": []
  },

  {
    "name": "Aditya Mishra",
    "email": "aditya.mishra@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=8",
    "location": "Kanpur, India",
    "bio": "Learning backend development.",
    "education": {
      "college": "HBTU",
      "degree": "B.Tech",
      "branch": "IT",
      "graduationYear": 2026,
      "cgpa": "7.8"
    },
    "skills": ["Node.js", "MongoDB"],
    "projects": []
  },

  {
    "name": "Pooja Patel",
    "email": "pooja.patel@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=9",
    "location": "Ahmedabad, India",
    "bio": "Frontend enthusiast.",
    "education": {
      "college": "GTU",
      "degree": "B.Tech",
      "branch": "Computer Engineering",
      "graduationYear": 2025,
      "cgpa": "8.0"
    },
    "skills": ["HTML", "CSS", "JavaScript"],
    "projects": []
  },

  {
    "name": "Saurav Das",
    "email": "saurav.das@gmail.com",
    "role": "student",
    "profilePhoto": "https://i.pravatar.cc/150?img=10",
    "location": "Kolkata, India",
    "bio": "Exploring full stack development.",
    "education": {
      "college": "JU",
      "degree": "B.Tech",
      "branch": "CSE",
      "graduationYear": 2026,
      "cgpa": "8.2"
    },
    "skills": ["React", "Express"],
    "projects": []
  }
]

export default dummyUsers;