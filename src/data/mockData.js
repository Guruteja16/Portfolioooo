export const initialData = {
  landing: {
    name: "Udayagiri GuruTeja",
    tagline: "Aspiring Software Developer | AI & DSA Enthusiast",
    about: "I am a passionate Computer Science student at Lovely Professional University with strong skills in DSA and AI. I enjoy solving real-world problems through intelligent systems and continuously improving my technical expertise.",
    avatar: "/profile.jpg",
  },
  skills: {
    technical: [
      { id: 1, name: "C++ (OOP & DSA)", level: 90 },
      { id: 2, name: "Python", level: 85 },
      { id: 3, name: "React & UI", level: 80 },
    ],
    tools: [
      { id: 1, name: "Git & GitHub", level: 85 },
      { id: 2, name: "VS Code", level: 95 },
    ],
    soft: [
      { id: 1, name: "Problem Solving", level: 95 },
      { id: 2, name: "Team Communication", level: 90 },
    ]
  },
  projects: [
    {
      id: 1,
      title: "T5 NLP Model for Health Schemes",
      description: "An AI model using T5 to extract and process health scheme data efficiently.",
      techStack: ["Python", "HuggingFace", "NLP"],
      image: "/T5 NLP Model for Health Schemes.jpg",
      liveLink: "https://live-demo-domain.com",
      githubLink: "https://github.com/Guruteja16/T5-NLP-Model-for-Health-Schemes"
    },
    {
      id: 2,
      title: "Contact Book using Arrays",
      description: "A fast, array-based contact management system implemented natively.",
      techStack: ["C++", "DSA"],
      image: "/simple contact book.jpg",
      liveLink: "https://live-demo-domain.com",
      githubLink: "https://github.com/Rishix22/Contact-Book"
    },
    {
      id: 3,
      title: "AI-Powered Health Monitoring System",
      description: "A comprehensive artificial intelligence system for proactive health monitoring.",
      techStack: ["Python", "TensorFlow", "React"],
      image: "/AI-Powered Health Monitoring System.jpg",
      liveLink: "https://live-demo-domain.com",
      githubLink: "https://github.com/Rishix22/Health-Monitoring"
    }
  ],
  certifications: [
    { id: 1, name: "Introduction to LLM", issuer: "Google", date: "January 2025 - April 2025", link: "#", image: "https://picsum.photos/seed/cert1/800/600" },
    { id: 2, name: "Privacy and Security in Online Social Media", issuer: "NPTEL Swayam", date: "April 2025", link: "/NPTEL.pdf.pdf", image: "/NPTEL.jpg.jpeg" }
  ],
  training: [],
  education: [
    { id: 1, degree: "Bachelor of Technology - Computer Science and Engineering; CGPA: 6.5", institution: "Lovely Professional University Punjab, India", timeline: "Since August 2023" },
    { id: 2, degree: "Intermediate; Percentage: 94.8%", institution: "Narayana college Vijayawada, Andhra", timeline: "June 2021 - March 2023" },
    { id: 3, degree: "Matriculation; Percentage: 99%", institution: "R.R school Giddaluru, Andhra", timeline: "June 2020 - March 2021" }
  ],
  contact: {
    email: "guruteja.16@gmail.com",
    mobile: "+91 8897679251",
    linkedin: "www.linkedin.com/in/guruteja-b201b42b4",
    github: "github.com/Rishix22"
  }
};
