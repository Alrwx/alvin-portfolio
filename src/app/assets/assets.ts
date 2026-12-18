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
import profile_img from './profile-img.png';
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
import taskmate_image from './taskmate-card.png';
import cadence_image from './cadence.png';
import synth_image from './synth.png';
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
    cadence_image,
    synth_image,
    user_image,
    user_image_2,
    next_icon
};


export const workData = [
    {
        title: 'Cadence',
        description: 'Meta Quest 3S app that lets people who lost their speech talk again in their own cloned voice, with a Go WebSocket gateway pairing headset and phone and streaming audio to Whisper for low-latency replies.',
        bgImage: assets.cadence_image,
        bio: "",
        stack: 'Go, TypeScript, WebXR, Python, FastAPI, WebSockets',
        githubLink: "https://github.com/Alrwx/Cadence",
        demoLink: "",
    },
    {
        title: 'Real-Time Audio Synthesizer',
        description: 'Hardware synth on an ATXmega128A1U that maps keyboard input to 12 notes across octaves, offloading wave generation to a 4-channel DMA controller that streams lookup tables to the DAC, with sine and exponential-decay modes held under 2% frequency variance.',
        bgImage: assets.synth_image,
        bio: "",
        stack: 'C, AVR Assembly, DMA, DAC',
        githubLink: "https://github.com/Alrwx/Audio-Synthesizer-",
        demoLink: "",
    },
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
    title: "Datadog",
    role: "Incoming Software Engineering Intern",
    type: "Internship",
    date: "Summer 2027",
    description: "Joining Datadog in Manhattan, NY as a Software Engineering Intern for Summer 2027.",
    highlights: ["Software Engineering Intern"],
    linkedIn: "https://www.linkedin.com/company/datadog/",
  },
  {
    title: "IBM",
    role: "Forward Deployed Engineering Intern",
    type: "Internship",
    date: "May 2026 - Aug 2026",
    description: "Built hybrid RAG agents using BM25, K-NN, Milvus, and OpenSearch for IBM Z support, reducing lookup time by 80%. Scored RAG over 30K+ docs with RAGAS LLM-as-a-judge, tuning retrieval via Bayesian optimization on OpenShift. Built an iterative Log Validator Agent that diagnoses and resolves pod failures with an 83% success rate, and automated a 12-stage RAG pipeline across 6 repositories and EKS with Jenkins, eliminating manual overhead.",
    highlights: [
      "hybrid RAG agents",
      "IBM Z",
      "80%",
      "30K+ docs",
      "RAGAS",
      "Bayesian optimization",
      "OpenShift",
      "Log Validator Agent",
      "83%",
      "12-stage RAG pipeline",
      "Jenkins",
    ],
    linkedIn: "https://www.linkedin.com/company/ibm/",
  },
  {
    title: "UF Association for Computing Machinery",
    role: "Technical Lead",
    type: "Student Org",
    date: "Jan 2026 - Aug 2026",
    description: "Owned and developed the entire backend, then led a team of 7 student developers to build and scale club-specific features. Optimized PostgreSQL query latency and RLS policies, maintaining sub-100ms API responses under peak event loads. Standardized developer workflows with Docker and Supabase CLI to safely isolate mock data from production, and architected developer audit logs, RBAC ownership transfer workflows, and dynamic CMS templates for custom branding.",
    highlights: [
      "entire backend",
      "team of 7",
      "PostgreSQL",
      "sub-100ms",
      "Docker",
      "Supabase CLI",
      "audit logs",
      "RBAC",
      "CMS templates",
    ],
    linkedIn: "https://www.linkedin.com/company/acm-uf/",
  },
  {
    title: "Debate Central",
    role: "Software Engineering Intern",
    type: "Startup",
    date: "Dec 2025 - May 2026",
    description: "Boosted auth capacity 50x by integrating Clerk JWT middleware into FastAPI, offloading session verification. Secured platform data by engineering Row-Level Security policies and RBAC across 4 roles (Debaters, Judges, Admins, Spectators), and built 25+ async FastAPI endpoints using Pydantic schemas to automate profile and debate scoring workflows.",
    highlights: [
      "50x",
      "Clerk JWT middleware",
      "FastAPI",
      "Row-Level Security",
      "RBAC",
      "25+ async FastAPI endpoints",
      "Pydantic",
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
  {
    organization: "UF Association for Computing Machinery",
    role: "Design Team Director",
    dates: "Jan 2026 - Present",
    description: "Promoted from Marketing Director to lead the design team. Directed a team of 7 engineers across 3 client integrations to deliver reliable check-in and attendance workflows, and structured an 8-week roadmap of two-week sprints to accelerate feature delivery for partner organizations.",
  },
  {organization: "MLT - Management Leadership for Tomorrow",
    role: "Software Engineering Track Fellow",
    dates: "Nov 2025 - Present",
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
    dates: "Aug 2024 - Jan 2026",
    description: "Led marketing strategy and digital presence for UF ACM, driving awareness and engagement across the chapter's programs and events before being promoted to Design Team Director.",
  },
]

export const infoList = [
    { icon: assets.code_icon, title: 'Languages', description: 'Python, C++, JavaScript, TypeScript, SQL, C, Java' },
    { icon: assets.edu_icon,title: 'Education', description: 'B.S. Computer Science (May 2028), Minor in Electrical Engineering, AI Certificate' },
    { icon: assets.project_icon, title: 'Projects', description: 'Focused on infrastructure and AI infra, with some full-stack work too' }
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