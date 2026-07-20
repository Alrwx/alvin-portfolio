import type { StaticImageData } from 'next/image';
import code_icon from './code-icon.png';
import edu_icon from './edu-icon.png';
import project_icon from './project-icon.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import profile_img from './profile-img.jpeg';
import download_icon from './download-icon.png';
import header_bg_color from './header-bg-color.png';
import arrow_icon from './arrow-icon.png';
import menu_black from './menu-black.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import tldr_image from './tldr.jpeg';
import taskmate_image from './TaskMate.jpg';
import user_image from './user-image.jpeg';
import user_image_2 from './user-image-2.jpeg';
import react_icon from './react.svg'
import next_icon from './next.svg'


export const assets = {
    code_icon,
    edu_icon,
    project_icon,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    profile_img,
    download_icon,
    header_bg_color,
    arrow_icon,
    menu_black,
    close_black,
    close_white,
    web_icon,
    right_arrow,
    react_icon,
    send_icon,
    tldr_image,
    taskmate_image,
    user_image,
    user_image_2,
    next_icon
};


export const workData = [
    {
        title: 'TL;DR: Course Manager',
        description: 'AI syllabus parser (98% accuracy) that automates dashboards & .ics calendar exports — scaled to 200+ courses with a context-aware chatbot and review board.',
        bgImage: assets.tldr_image,
        bio: "",
        stack: 'Next.js, React, Supabase, Python, TypeScript, GeminiAPI',
        githubLink: "https://github.com/PaoloAJ/SwampHacks-26",
        demoLink: "https://devpost.com/software/tldr-y4v2ha",
    },
    {
        title: 'Taskmate',
        description: 'Secure, real-time social productivity platform for college students with .edu verification, DynamoDB/S3 architecture, and an AWS Amplify admin dashboard with RBAC.',
        bgImage: assets.taskmate_image,
        bio: "",
        stack: 'Next.js, AWS, JavaScript, React',
        githubLink: "https://github.com/PaoloAJ/TaskMate",
        demoLink: "",
    },
    {
        title: 'MovieMatcher',
        description: 'Movie Recommendations based on your favorites',
        bio: "",
        bgImage: assets.header_bg_color,
        stack: 'Flask, C++, Python',
        githubLink: "https://github.com/Alrwx/Project-3---Movie-Matcher",
        demoLink: "https://www.youtube.com/watch?v=fMej5pbPSQ",
    }
];

export interface ExperienceItem {
  title: string;
  role: string;
  type: string;
  date: string;
  description: string;
  highlights: string[];
  linkedIn?: string;
  /** optional company/org logo — falls back to no image if unset */
  image?: StaticImageData;
}

export const ExperienceData: ExperienceItem[] = [
  {
    title: "IBM",
    role: "Forward Deployed Engineering Intern",
    type: "Internship",
    date: "May 2026 - August 2026",
    description: "Engineered a RAG system for Watson Assistant for Z so clients and Forward Deployed Engineers can naturally query complex Z mainframe infrastructure requirements. Architected and deployed a distributed pipeline on OpenShift integrating OpenSearch — document chunking, retrieval ranking, and prompt orchestration — to sharpen the precision of LLM-generated responses, and is building a self-hosted Jenkins CI/CD pipeline on AWS to speed up delivery for the wider engineering team.",
    highlights: [
      "RAG system",
      "Watson Assistant for Z",
      "OpenShift",
      "OpenSearch",
      "document chunking",
      "retrieval ranking",
      "prompt orchestration",
      "Jenkins CI/CD",
    ],
    linkedIn: "https://www.linkedin.com/company/ibm/",
  },
  {
    title: "Debate Central",
    role: "Backend Lead",
    type: "Startup",
    date: "Dec 2025 - May 2026",
    description: "Boosted authentication capacity 50x by integrating Clerk into the Supabase and FastAPI backend infrastructure. Secured platform data with a 4-table PostgreSQL schema enforcing strict Row-Level Security across 4 roles, and eliminated manual updates by building 25+ FastAPI endpoints for profiles and debates.",
    highlights: [
      "Clerk",
      "Supabase",
      "FastAPI",
      "PostgreSQL",
      "Row-Level Security",
      "25+ FastAPI endpoints",
    ],
    linkedIn: "https://www.linkedin.com/company/debate-central-inc/",
  },
  {
    title: "Prepify AI",
    role: "Software Engineering Intern",
    type: "Internship",
    date: "Oct 2025 - Dec 2025",
    description: "Developed adaptive practice modules using an n8n pipeline that generates quizzes from active dialogue, and built a state-driven learning interface spanning 40+ modules across 4 units that dynamically unlocks content based on completion.",
    highlights: [
      "n8n pipeline",
      "adaptive practice modules",
      "state-driven learning interface",
      "40+ modules",
    ],
    linkedIn: "https://www.linkedin.com/company/prepify-ai/",
  },
];

export interface LeadershipItem {
  organization: string;
  role: string;
  dates: string;
  description: string;
  /** optional org logo/photo — falls back to no image if unset */
  image?: StaticImageData;
}

export const LeadershipData: LeadershipItem[] = [
  //not a company only design team stuff lol
  // { 
  //   title: "UF Association for Computing Machinery",
  //   role: "Forward Deployed Software Engineer",
  //   type: "Student Organization",
  //   date: "Jan 2026 - Present",
  //   description: "Scaled backend infrastructure to support 50k+ users with a centralized Supabase schema featuring RLS and multi-org isolation. Directed a team of 7 engineers across 3 client integrations to deliver reliable check-in and attendance workflows, and structured an 8-week roadmap of two-week sprints to accelerate feature delivery for partner organizations.",
  //   highlights: [
  //     "Supabase",
  //     "RLS",
  //     "multi-org isolation",
  //     "50k+ users",
  //     "8-week roadmap",
  //   ],
  // },
  {organization: "UF Association for Computing Machinery",
    role: "Design Team Director",
    dates: "Jan 2026 - Present",
    description: "Directed a team of 7 engineers across 3 client integrations to deliver reliable check-in and attendance workflows, and structured an 8-week roadmap of two-week sprints to accelerate feature delivery for partner organizations.",
  },
  {organization: "MLT - Management Leadership for Tomorrow",
    role: "CP Fellow",
    dates: "Nov 2026 - Present",
    description: "Selected from a national pool to engage in an intensive 18-month software engineering and leadership development program.",
  },
  {
    organization: "Breakthrough Tech — Cornell University",
    role: "AI/ML Fellow",
    dates: "Mar 2026 - Present",
    description: "Building industry-sponsored AI/ML projects and mastering model deployment through intensive technical sprints.",
  },
  {
    organization: "UF ColorStack",
    role: "Secretary",
    dates: "Mar 2026 - Present",
    description: "Supporting chapter operations and communications for UF's ColorStack community, helping connect Black and Latinx students in tech with career and mentorship opportunities.",
  },
  {
    organization: "UF Association for Computing Machinery",
    role: "Marketing Director",
    dates: "Aug 2024 - Present",
    description: "Leading marketing strategy and digital presence for UF ACM, driving awareness and engagement across the chapter's programs and events.",
  },
]

export const infoList = [
    { icon: assets.code_icon, title: 'Languages', description: 'Python, C++, JavaScript, TypeScript, SQL, C, Java, HTML/CSS, VHDL, Assembly' },
    { icon: assets.edu_icon,title: 'Education', description: 'B.S. Computer Science (3.9 GPA), Minor in Electrical Engineering, AI Certificate' },
    { icon: assets.project_icon, title: 'Projects', description: 'Focused primarily on Backend / System Design, but included Full-Stack work!' }
];


//work in progress, template assets for now
export const techIconMap: { [key: string]: any } = {
  'Next.js': assets.next_icon,
  'React': assets.react_icon,
  'Supabase': assets.firebase,
  'MongoDB': assets.mongodb,
  'AWS': assets.firebase,
  'DynamoDB': assets.firebase,
  'S3': assets.firebase,
  'GraphQL': assets.right_arrow,
  'Tailwind CSS': assets.right_arrow,
  'Flask': assets.firebase,
  'C++': assets.code_icon,
  'Python': assets.code_icon,
  'Firebase': assets.firebase,
  'Git': assets.git,
  'SFML': assets.firebase,
  'Pygame': assets.firebase,
};

// export const projects = [
//     {
//         title: "TL;DR",
//         description: "asdas",
//         technologies: ["Supabase", "Next.js", "Tailwind CSS", "React"],
//         githubLink: "https://github.com/PaoloAJ/SwampHacks-26",
//         demoLink: "https://devpost.com/software/tldr-y4v2ha",
//         image: "",
//         long_bio: "",
//     },
//     {
//         title: "TaskMate",
//         description: "asdas",
//         technologies: ["AWS", "Next.js", "Tailwind CSS", "React"],
//         githubLink: "https://github.com/PaoloAJ/TaskMate",
//         demoLink: "",
//         image: "",
//         long_bio: "",
//     },
//     {
//         title: "MovieMatcher",
//         description: "High Performance movie recommendation app",
//         technologies: ["Flask", "React", "C++"],
//         githubLink: "https://github.com/Alrwx/Project-3---Movie-Matcher",
//         demoLink: "https://www.youtube.com/watch?v=fMej5pbPSQ",
//         image: "",
//         long_bio: "",
//     },
//     {
//         title: "MineSweeper",
//         description: "",
//         technologies: ["C++", "SFML"],
//         githubLink: "",
//         demoLink: "https://github.com/Alrwx/Minesweeper",
//         image: "",
//         long_bio: "",
//     },
//     {
//         title: "Whackamole",
//         description: "",
//         technologies: ["Python", "Pygame"],
//         githubLink: "https://github.com/Alrwx/Whackamole",
//         demoLink: "",
//         image: "",
//         long_bio: "",
//     },
//     {
//         title: "Sudoku",
//         description: "",
//         technologies: ["Python", "Pygame"],
//         githubLink: "https://github.com/PaoloAJ/Sudoku",
//         demoLink: "https://www.youtube.com/watch?v=AfeQyrh4t5k",
//         image: "",
//         long_bio: "",
//     },
// ]