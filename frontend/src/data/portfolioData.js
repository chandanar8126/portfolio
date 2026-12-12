// ============================================================
// portfolioData.js — Centralized configuration for Chandana R's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

import IEEEImage from '../assets/IEEE.png';
import MITSImage from '../assets/MITS.png';
import PyTorchImage from '../assets/PyTorch.png';
import MicrosoftImage from '../assets/microsoft.png';
import HackzionImage from '../assets/Hackzion.png';

export const personalInfo = {
  name: "Chandana R",
  firstName: "Chandana",
  brandName: "Chandana R",
  title: "Full Stack Developer & AI/ML Enthusiast",
  location: "Bengaluru, Karnataka",
  phone: "+91 81474-16339",
  emails: {
    primary: "chandanar8126@gmail.com",
  },
  summary:
    "Final-year Computer Science Engineering student (CGPA: 9.48/10) with hands-on experience across full-stack web development and applied Machine Learning/NLP. Built and fine-tuned transformer models (T5, FLAN-T5) for text simplification, built real-time computer vision systems with YOLOv8 and DeepFace, and integrated LLM APIs (Groq, Gemini) into full-stack products using React, Node.js, and Flask.",
  resumeUrl: "/Chandana_R.pdf",
};

export const socialLinks = {
  github: "https://github.com/chandanar8126",
  linkedin: "https://www.linkedin.com/in/chandana-r-274036331",
  instagram: "https://www.instagram.com/",
};

export const heroContent = {
  greeting: "Design-minded,",
  tagline: "detail-obsessed",
  titleHighlight: "CHANDANA",
  subtitle:
    "I build software that feels effortless, from the first line to the final pixel.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:chandanar8126@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Chandana,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Chandana_R.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: "Full stack by training, AI by curiosity. I'm Chandana, a developer in Bengaluru who takes ideas from first sketch to working product and keeps exploring impactful AI experiences across the city.",
  bioHighlight: "Chandana",
  techStack: ["Python", "PyTorch", "Hugging Face"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "From first sketch to shipped product",
  description:
    "A practical process for turning ideas into polished full-stack products and AI-powered features.",
  cards: [
    {
      number: "01",
      title: "Understand",
      text: "Start with the real problem. I map user needs, plan the data model, and sketch the architecture before writing code, using practical product thinking and real-world system design experience.",
    },
    {
      number: "02",
      title: "Build the Interface",
      text: "Fast, responsive UIs with React, Vite, and Tailwind, built as reusable components under a consistent theme system.",
    },
    {
      number: "03",
      title: "Power the Backend",
      text: "Node.js and Express APIs backed by MongoDB, secured with JWT/OAuth and protected with rate limiting. I automate repetitive work too, like bulk-importing products from Excel.",
    },
    {
      number: "04",
      title: "Add the Intelligence",
      text: "LLMs, Hugging Face models, and multi-agent systems connected through Flask and Node APIs, as in CareerPilot's Groq-powered roadmaps and AI Reading Helper's text simplification.",
    },
    {
      number: "05",
      title: "Ship and Refine",
      text: "Git workflows, bug fixes, performance tuning, and clear documentation. Lazy model loading cut startup time in AI Reading Helper and made the experience faster.",
    },
  ],
  endText: "Idea in. Working product out.",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Frontend",
      skills: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "JavaScript",
        "TypeScript",
        "HTML",
        "CSS",
        "Responsive Design"
      ]
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "C",
        "C++",
        "Python",
        "Flask",
        "JWT & OAuth Authentication",
        "Rate Limiting"
      ]
    },
    {
      title: "Databases",
      skills: [
        "MongoDB (Mongoose)",
        "SQL",
        "Supabase"
      ]
    },
    {
      title: "AI & Machine Learning",
      skills: [
        "LLM Integration (Groq Llama 3.3)",
        "HuggingFace Transformers",
        "NLTK",
        "OpenCV",
        "YOLOv8",
        "Multi-Agent Systems"
      ]
    }
  ]
};

// Journey map coordinates and details
export const journeyList = [
  {
    name: "Oxford English School",
    location: "Devanahalli, Bengaluru",
    type: "Primary & Secondary Schooling",
    duration: "Completed",
    details: "Built foundational scientific temperament and computational interest.",
    coords: { lat: 13.248, lng: 77.713 }
  },
  {
    name: "Deeksha Vidyanagar",
    location: "Airport Road, Bengaluru",
    type: "Pre-University College (PUC)",
    duration: "Completed",
    details: "Specialized in Physics, Chemistry, Mathematics, and Computer Science.",
    coords: { lat: 13.205, lng: 77.678 }
  },
  {
    name: "Garden City University",
    location: "OMR Campus, Old Madras Road, Bengaluru",
    type: "B.E. – Computer Science & Engineering",
    duration: "Present",
    details: "Final-year CSE student (CGPA 9.48/10) working across full-stack development, NLP/transformers, and applied machine learning.",
    coords: { lat: 12.980, lng: 77.637 }
  },
  {
    name: "Dion Power Solutions",
    location: "Kodihalli, Bengaluru",
    type: "Full Stack Developer Intern",
    duration: "Ongoing",
    details: "Building e-commerce UI in React and Node.js/Express APIs backed by MongoDB, with automation and API integrations.",
    coords: { lat: 12.961, lng: 77.649 }
  }
];

// MemoryGallery — single canonical schema consumed by MemoryGallery.jsx
// NOTE: `memoryGalleryList` was removed during repo cleanup (duplicate schema, unused).
export const memoryGallery = [
  {
    id: 1,
    photo: IEEEImage,
    caption: "IEEE Student Branch",
    date: "2024 – 2026",
    eventType: "Leadership",
    icon: "⚡"
  },
  {
    id: 2,
    photo: MITSImage,
    caption: "2nd Prize – PharmAgent Paper",
    date: "March 2026",
    eventType: "Academic Achievement",
    icon: "🏆"
  },
  {
    id: 3,
    photo: PyTorchImage,
    caption: "PyTorch Meetup",
    date: "June 2026",
    eventType: "AI Community",
    icon: "🤖"
  },
  {
    id: 4,
    photo: MicrosoftImage,
    caption: "Microsoft Build",
    date: "June 2026",
    eventType: "Developer Conference",
    icon: "💼"
  },
  {
    id: 5,
    photo: HackzionImage,
    caption: "Hackzion V3",
    date: "April 2026",
    eventType: "Hackathon",
    icon: "🚀"
  }
];

// Achievements & Activities
export const leadershipList = [
  {
    title: "2nd Prize – Paper Presentation, ASHV 2K26 (MITS)",
    description: "Proposed PharmAgent: a Multi-Agent AI Architecture for pharmacy supply chain management and automated drug stock prediction.",
    role: "Presenter & Lead Researcher",
    badge: "Paper Presentation"
  },
  {
    title: "IEEE Student Branch, Bengaluru",
    description: "Coordinating technical events, expert seminars, and hackathons; managing volunteer committees and operations.",
    role: "IEEE General Secretary",
    badge: "Leadership"
  },
  {
    title: "Hackathon Participated - HACKZION V3",
    description: "Participated in HACKZION V3, a 24-hour national-level AI/ML hackathon conducted at AMCE Engineering College in April 2026.",
    role: "Participant",
    badge: "Hackathon"
  }
];

// Internships List (For backup text reference if needed)
export const internshipsList = [
  {
    organization: "Dion Power Solutions LLP",
    role: "Full Stack Developer Intern",
    duration: "Ongoing",
    skills: [
      "Built and refined the e-commerce UI in React, Vite, and Tailwind CSS",
      "Wrote Node.js automation scripts to bulk-import products from Excel into MongoDB",
      "Added rate limiting to Express APIs for better security",
      "Explored WhatsApp Business and Meta Cloud API integrations",
      "Prepared a supply-chain stability plan with ER diagram and data model design",
      "Certificate: Internship is ongoing"
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Git", "Meta Cloud API"]
  },
  {
    organization: "Pluto Academy",
    role: "AI/ML Intern",
    duration: "Completed (2026)",
    skills: [
      "Performed Zomato EDA on 9,551 rows and 21 columns",
      "Built Titanic survival prediction models and compared performance",
      "Created business insights using 6 chart types and data visualization",
      "Random Forest achieved 82.12% accuracy",
      "Certificate ID: PA-OL-AIML-2026-058"
    ],
    tech: ["Python", "EDA", "Data Visualization", "Random Forest", "Machine Learning"]
  }
];

// Core competencies
export const softSkillsList = [
  { name: "Leadership", desc: "Serving as General Secretary of IEEE branch, managing student volunteers and teams." },
  { name: "Public Speaking", desc: "Presenting research papers confidently and hosting technical summits and expert panels." },
  { name: "Problem Solving", desc: "Breaking down high-level AI/ML challenges and coding clean, modular backend solutions." },
  { name: "Communication", desc: "Translating technical requirements and ML pipelines into accessible terms for cross-functional peers." }
];

export const projects = [
  {
    id: "ai-dyslexia-helper",
    number: "01",
    badge: "Flagship NLP Project",
    title: "AI Reading Helper for Dyslexia",
    description:
      "A Flask-based web application that simplifies text for dyslexia students. Fine-tuned T5 and FLAN-T5 transformer models via Hugging Face for text simplification, integrated Tesseract OCR for image text extraction, and incorporated text-to-speech audio outputs using gTTS.",
    techTags: [
      "Python",
      "Hugging Face",
      "T5 & FLAN-T5",
      "Tesseract OCR",
      "gTTS",
      "Flask",
      "HTML/CSS",
    ],
    links: {
      github: "https://github.com/chandanar8126/AI-Reading-Helper",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "careerpilot",
    number: "02",
    badge: "LLM Agent System",
    title: "CareerPilot",
    description:
      "An LLM-powered career guidance system. Engineered structured prompts for Gemini LLM to generate consistent JSON-formatted resume analysis, career roadmaps, and interview questions. Implemented API integrations and function calling patterns.",
    techTags: ["Gemini API", "LLMs", "Node.js", "React.js"],
    links: {
      github: "https://github.com/chandanar8126/CareerPilot",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Deep Learning & AI Community Learning",
      issuer: "PyTorch Meetup",
      icon: "🤖",
    },
    {
      name: "2nd Prize – Paper Presentation (PharmAgent)",
      issuer: "ASHV 2K26 (MITS)",
      icon: "🏆",
    },

  ],
  viewAllUrl: "https://github.com/chandanar8126",
};

export const education = {
  degree: "B.E. – Computer Science & Engineering",
  institution: "Bengaluru, Karnataka",
  cgpa: "9.48",
  graduation: "Present",
  twelfth: "PUC Science – Deeksha Vidyanagar",
  tenth: "Schooling – Oxford English School",
};

export const footerContent = {
  taglines: [
    "Machine Learning & Web Engineering",
    "Python · PyTorch · Hugging Face · React",
    "Intelligent Agent Systems",
  ],
  credential: "BE CSE Student · CGPA 9.48",
  copyright: `© ${new Date().getFullYear()} Chandana R | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
