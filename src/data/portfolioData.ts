export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  duration: string;
  responsibilities: string[];
}

export interface ProjectItem {
  title: string;
  duration: string;
  summary: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
}

export const personalInfo = {
  greeting: "Hello, I'm",
  name: "ALDRIN JAYAKUMAR",
  displayName: "Aldrin Jayakumar",
  title: "AI / ML Engineer",
  heroSubtitle: "AI / ML Engineer | Aspiring Data Analyst",
  heroTagline:
    "Build intelligent solutions through AI, machine learning, data analytics, and technology.",
  location: "Chennai, India",
  email: "aldrinaiml@dmice.ac.in",
  phone: "7200827980",
  resumeFileName: "Aldrin_Jayakumar_Resume.pdf",
  // Update these two URLs with your personal GitHub and LinkedIn profile links when ready.
  githubUrl: "https://github.com/aldrinjayakumar-ai",
  linkedinUrl: "https://www.linkedin.com",
  about:
    "I am a Computer Science Engineering student at DMI College of Engineering with a strong interest in Artificial Intelligence, Machine Learning, Data Analytics, and Database Management. I have practical experience in web development and AI-driven analytics projects. I enjoy building technology solutions, exploring data, and continuously developing my technical skills.",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description:
      "Building responsive web interfaces and writing structured, maintainable code across core programming and web languages.",
    skills: ["C++", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    description:
      "Transforming raw datasets into clear visual insights, dashboards, and structured reports to support data-driven decisions.",
    skills: ["Microsoft Excel", "Power BI"],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Designing normalized schemas, modeling relational data, and querying enterprise and cloud database platforms.",
    skills: [
      "SQL",
      "MySQL",
      "Oracle",
      "Snowflake",
      "RDBMS",
      "Data Modeling",
      "Schema Design",
      "Relational Databases",
    ],
  },
  {
    id: "tools",
    title: "Tools and Platforms",
    description:
      "Working comfortably across version control, modern code editors, and Linux-based development environments.",
    skills: ["GitHub", "Visual Studio Code", "Ubuntu"],
  },
];

export const workExperience: ExperienceItem[] = [
  {
    role: "Python & AI Intern",
    company: "MSME (Ministry of Micro, Small and Medium Enterprises of India)",
    duration: "June – July 2026 (1.5 Months)",
    responsibilities: [
      "Completed a 1.5-month internship in Python and Artificial Intelligence.",
    ],
  },
  {
    role: "Junior Web Developer Intern",
    company: "Rubix Tech Pvt. Ltd.",
    location: "Chennai",
    duration: "July 2025 – August 2025",
    responsibilities: [
      "Assisted in developing dynamic web applications.",
      "Wrote, tested, and debugged code using HTML, CSS, and JavaScript.",
      "Collaborated with design and development teams.",
      "Implemented web performance optimization and maintenance practices.",
    ],
  },
  {
    role: "Junior Web Developer Intern",
    company: "Rubix Technologies",
    duration: "January 2025 (1 Month)",
    responsibilities: [
      "Worked as a Junior Web Developer for a 1-month internship.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "AI Social Media Trend Analysis",
    duration: "October 2025 – Present",
    summary:
      "Developed an AI-driven analytics system to analyze social media data across multiple platforms.",
    highlights: [
      "Analyzes posts, hashtags, and engagement metrics.",
      "Uses NLP models for sentiment classification.",
      "Detects conversation volume spikes and trending topics.",
      "Generates visual summaries for brand insights.",
    ],
    tags: [
      "AI",
      "Machine Learning",
      "NLP",
      "Sentiment Analysis",
      "Data Analytics",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Engineering – Computer Science",
    institution: "DMI College of Engineering",
    duration: "2023 – 2027",
    location: "Chennai, India",
  },
];

export const extracurricularActivities: ActivityItem[] = [
  {
    id: "chess",
    title: "Chess",
    subtitle: "Strategic thinking, pattern recognition, and analytical problem-solving.",
  },
  {
    id: "photoshop",
    title: "Photoshop Artistry",
    subtitle: "Digital composition, visual storytelling, and creative image design.",
  },
];
