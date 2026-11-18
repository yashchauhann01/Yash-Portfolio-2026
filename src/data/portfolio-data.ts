import {
  PrivateContactDetails,
  PublicPortfolioData,
  SocialLinks,
} from "../types";

/**
 * PRIVATE CONTACT DETAILS
 * Exported separately so non-private data can be cleanly passed to AI chatbot context.
 */
export const privateContactDetails: PrivateContactDetails = {
  phone: "+91 9599086935",
  email: "chauhan19yash@gmail.com",
};

/**
 * SOCIAL & CODING PLATFORM LINKS
 */
export const socialLinks: SocialLinks = {
  linkedin: "https://www.linkedin.com/in/yashchauhann01/",
  github: "https://github.com/yashchauhann01",
  leetcode: "https://leetcode.com/u/yashchauhann01/",
  codechef: "https://www.codechef.com/users/yashchauhann01",
  hackerrank: "https://www.hackerrank.com/profile/chauhan19yash",
};

/**
 * PUBLIC PORTFOLIO DATA (Single Source of Truth)
 * Strictly derived from resume.md facts.
 */
export const portfolioData: PublicPortfolioData = {
  personalInfo: {
    name: "Yash Chauhan",
    location: "Ghaziabad, Uttar Pradesh",
    roles: ["Full Stack Developer", "B.Tech CSE (Data Science) Student"],
    headline:
      "B.Tech CSE (Data Science) student and full stack developer building scalable web applications and data-driven solutions.",
    about: [
      "B.Tech Computer Science and Engineering (Data Science) student at ABES Engineering College with hands-on professional experience in full-stack web engineering, microservices, and modern frontend architectures.",
      "Experienced in architecting production web apps using Spring Boot, React, Next.js, Node.js, and Retool, prioritizing clean code reviews, secure RESTful APIs, and scalable containerization.",
    ],
  },

  socialLinks,

  education: [
    {
      id: "edu-1",
      institution: "ABES Engineering College",
      location: "Ghaziabad, Uttar Pradesh",
      degree: "B.Tech in CSE (Data Science)",
      fieldOfStudy: "Computer Science and Engineering (Data Science)",
      startYear: "2023",
      endYear: "2027",
      expectedYearConfirmation: "2027",
    },
    {
      id: "edu-2",
      institution: "Bal Jyoti Public School",
      location: "Ghaziabad, Uttar Pradesh",
      degree: "Senior Secondary (PCM)",
      percentage: "76%",
      startYear: "2022",
      endYear: "2023",
      expectedYearConfirmation: "",
    },
    {
      id: "edu-3",
      institution: "Bal Jyoti Public School",
      location: "Ghaziabad, Uttar Pradesh",
      degree: "High School",
      percentage: "87%",
      startYear: "2020",
      endYear: "2021",
      expectedYearConfirmation: "",
    },
  ],

  skills: [
    {
      category: "Programming Languages",
      items: ["C", "Java", "Python"],
    },
    {
      category: "Frontend Development",
      items: [
        "React.js",
        "Redux Toolkit",
        "Retool",
        "JavaScript (ES6+)",
        "TypeScript",
        "Responsive Design",
      ],
    },
    {
      category: "Backend Development",
      items: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Spring Boot",
        "Docker",
      ],
    },
    {
      category: "Database Management",
      items: ["MongoDB", "PostgreSQL", "NoSQL Database Design"],
    },
    {
      category: "Cloud Computing",
      items: ["AWS (Amazon Web Services)"],
    },
    {
      category: "Version Control and Tools",
      items: ["Git/GitHub", "Bitbucket", "Postman (API Testing)"],
    },
    {
      category: "Core CS & Algorithms",
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
      ],
    },
    {
      category: "Soft Skills",
      items: ["Leadership", "Communication", "Strategic Thinking"],
    },
  ],

  experiences: [
    {
      id: "exp-1",
      company: "Venwiz",
      role: "Software Engineer Intern",
      locationType: "Remote",
      startDate: "Jan 2026",
      endDate: "Apr 2026",
      highlights: [
        "Developed internal dashboards using Retool, React, and JavaScript, improving data-driven workflows and UI consistency.",
        "Implemented secure API integrations and optimized queries for large datasets.",
      ],
    },
    {
      id: "exp-2",
      company: "Zidio Development",
      role: "Full Stack Developer Intern",
      locationType: "Hybrid",
      startDate: "Aug 2025",
      endDate: "Nov 2025",
      highlights: [
        "Engineered and deployed web applications using Spring Boot and MySQL.",
        "Gained hands-on experience in industry-standard code reviews, version control (Git), and CI/CD practices.",
      ],
    },
  ],

  projects: [
    {
      id: "proj-1",
      title:
        "AI-Powered Crop Yield Prediction & Optimization Platform",
      duration: "In progress",
      technologies: [
        "Next.js 14",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Context API",
        "Lucide Icons",
        "Node.js",
        "Express",
        "REST Services",
        "Python ML Microservice",
        "JSON-based communication",
      ],
      description:
        "Architected a production-grade agricultural intelligence platform using Next.js with a modular, reusable UI architecture. Enabled multilingual user onboarding, secure API communication, ML-based crop input analysis, yield prediction, and real-time advisory by integrating a dedicated prediction service.",
    },
    {
      id: "proj-2",
      title: "PeerConnect: Video Conferencing App",
      duration: "2 months",
      technologies: [
        "WebRTC",
        "Node.js",
        "Express.js",
        "Socket.IO",
        "JavaScript",
        "HTML/CSS",
        "Git & GitHub",
      ],
      description:
        "Developed a real-time multi-user video conferencing platform using WebRTC for peer-to-peer media streaming and Socket.IO for signaling. Implemented secure HTTPS connections, responsive UI with dynamic video grid layouts, media controls (audio/video toggle), and ensured seamless mobile-desktop compatibility.",
    },
    {
      id: "proj-3",
      title: "Ecommerce App",
      duration: "4 months",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "React.js",
        "Spring Boot",
        "Docker",
        "Git & GitHub",
        "Microservices",
      ],
      description:
        "Built a full-stack e-commerce web application using React and Spring Boot, developing secure RESTful APIs for user authentication, product management, and order processing. Dockerized frontend and backend services to enable scalable, consistent, and reliable deployment across environments.",
    },
  ],

  achievements: [
    {
      id: "ach-1",
      title: "CodeChef 500 difficulty rating certificate",
      organization: "CodeChef",
      date: "Jan 2025",
      type: "competitive",
    },
    {
      id: "ach-2",
      title: "Solution Challenge Hackathon",
      organization: "Hack2skill",
      date: "Jul 2025",
      role: "Team Leader",
      type: "hackathon",
    },
    {
      id: "ach-3",
      title: "Adobe India Hackathon",
      organization: "Adobe",
      date: "Sep 2025",
      role: "Team Leader",
      type: "hackathon",
    },
    {
      id: "ach-4",
      title: "PBEL Equivalent to Virtual Internship (Cybersecurity)",
      organization: "IBM",
      date: "Jul 2025",
      type: "certification",
    },
    {
      id: "ach-5",
      title: "AWS Academy Graduate (AWS Academy Cloud Foundations)",
      organization: "Amazon Web Services",
      date: "Jul 2025",
      type: "certification",
    },
    {
      id: "ach-6",
      title: "Smart India Hackathon",
      organization: "SIH'25 (ABESEC)",
      date: "Dec 2025",
      role: "Co-Leader",
      type: "hackathon",
    },
  ],
};
