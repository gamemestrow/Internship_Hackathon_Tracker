const dummyEvents = [
  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c1" },
    "eventName": "CodeSprint 2026",
    "eventType": "hackathon",
    "about": "## About Event\n\n- 24-hour coding challenge\n- Team-based competition\n\n**Win exciting prizes**",
    "startDate": { "$date": "2026-03-01T00:00:00Z" },
    "endDate": { "$date": "2026-03-02T00:00:00Z" },
    "prize": "10000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-10T10:00:00Z" },
    "__v": 0
  },
  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c2" },
    "eventName": "Frontend Developer Internship",
    "eventType": "internship",
    "about": "## Internship Details\n\n- React & Tailwind\n- Real-world projects\n\n**Certificate provided**",
    "startDate": { "$date": "2026-04-01T00:00:00Z" },
    "endDate": { "$date": "2026-06-30T00:00:00Z" },
    "prize": "5000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-12T09:30:00Z" },
    "__v": 0
  },
  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c3" },
    "eventName": "AI Buildathon",
    "eventType": "hackathon",
    "about": "## Build with AI\n\n- Machine Learning\n- AI-based solutions\n\n**Open for beginners**",
    "startDate": { "$date": "2026-03-15T00:00:00Z" },
    "endDate": { "$date": "2026-03-17T00:00:00Z" },
    "prize": "15000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-13T14:20:00Z" },
    "__v": 0
  },
  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c4" },
    "eventName": "Backend Internship Program",
    "eventType": "internship",
    "about": "## What You'll Learn\n\n- Node.js & Express\n- MongoDB\n\n**Hands-on experience**",
    "startDate": { "$date": "2026-05-01T00:00:00Z" },
    "endDate": { "$date": "2026-07-31T00:00:00Z" },
    "prize": "8000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-14T11:45:00Z" },
    "__v": 0
  },

  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c5" },
    "eventName": "Designathon",
    "eventType": "hackathon",
    "about": "## UI/UX Challenge\n\n- Creative designs\n- User-centric approach\n\n**Best design wins**",
    "startDate": { "$date": "2026-03-20T00:00:00Z" },
    "endDate": { "$date": "2026-03-21T00:00:00Z" },
    "prize": "7000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-15T16:00:00Z" },
    "__v": 0
  },

  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c6" },
    "eventName": "MERN Stack Internship",
    "eventType": "internship",
    "about": "## Tech Stack\n\n- MongoDB\n- Express\n- React\n- Node.js\n\n**Job-ready skills**",
    "startDate": { "$date": "2026-04-10T00:00:00Z" },
    "endDate": { "$date": "2026-07-10T00:00:00Z" },
    "prize": "9000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-16T12:10:00Z" },
    "__v": 0
  },

  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c7" },
    "eventName": "Open Source Hackathon",
    "eventType": "hackathon",
    "about": "## Contribute to Open Source\n\n- GitHub collaboration\n- Real projects\n\n**Community recognition**",
    "startDate": { "$date": "2026-04-05T00:00:00Z" },
    "endDate": { "$date": "2026-04-07T00:00:00Z" },
    "prize": "12000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-17T08:50:00Z" },
    "__v": 0
  },

  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c8" },
    "eventName": "Mobile App Internship",
    "eventType": "internship",
    "about": "## Internship Role\n\n- React Native\n- Android basics\n\n**Live project exposure**",
    "startDate": { "$date": "2026-06-01T00:00:00Z" },
    "endDate": { "$date": "2026-08-31T00:00:00Z" },
    "prize": "6000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-18T13:00:00Z" },
    "__v": 0
  },

  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c9" },
    "eventName": "Cyber Security Hackfest",
    "eventType": "hackathon",
    "about": "## Security First\n\n- Ethical hacking\n- Vulnerability testing\n\n**Beginner friendly**",
    "startDate": { "$date": "2026-05-05T00:00:00Z" },
    "endDate": { "$date": "2026-05-06T00:00:00Z" },
    "prize": "11000",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-19T15:30:00Z" },
    "__v": 0
  },

  {
    "_id": { "$oid": "6985f27226f7b4ef054cd6c10" },
    "eventName": "Data Analyst Internship",
    "eventType": "internship",
    "about": "## Skills Covered\n\n- Python\n- Data Visualization\n\n**Industry exposure**",
    "startDate": { "$date": "2026-05-15T00:00:00Z" },
    "endDate": { "$date": "2026-08-15T00:00:00Z" },
    "prize": "7500",
    "participants": [],
    "organizer": { "$oid": "6985f150f2dc4210cb1f0675" },
    "date": { "$date": "2026-02-20T09:00:00Z" },
    "__v": 0
  }
]

export default dummyEvents;