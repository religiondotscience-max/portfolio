import { Github, Linkedin, Twitter } from "lucide-react";

export const personalInfo = {
  name: "Anas Razy",
  title: "Full-Stack Developer",
  bio: "A passionate developer with a knack for building beautiful and functional web applications. I turn complex problems into simple, elegant solutions. I'm always eager to learn new technologies and improve my craft.",
  contact: {
    email: "alex.doe@example.com",
    social: [
      {
        name: "GitHub",
        url: "https://github.com",
        icon: Github,
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com",
        icon: Linkedin,
      },
      {
        name: "Twitter",
        url: "https://twitter.com",
        icon: Twitter,
      },
    ],
  },
};

export const projects = [
  {
    id: "project-1",
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with a modern UI, product management, and a secure checkout process. Built with Next.js, Stripe, and PostgreSQL.",
    image: {
      id: "e-commerce-platform",
      imageHint: "e-commerce website"
    },
    tags: ["Next.js", "React", "Stripe", "Tailwind CSS"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    id: "project-2",
    title: "Data Visualization Dashboard",
    description: "An interactive dashboard for visualizing complex datasets. Features dynamic charts and filters to provide insightful data analysis.",
    image: {
      id: "data-dashboard",
      imageHint: "data dashboard"
    },
    tags: ["React", "D3.js", "Express", "MongoDB"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    id: "project-3",
    title: "Task Management App",
    description: "A collaborative task management tool that helps teams stay organized and productive. Includes features like boards, lists, and cards.",
    image: {
      id: "task-app",
      imageHint: "task management"
    },
    tags: ["Vue.js", "Firebase", "Vuetify"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    id: "project-4",
    title: "Personal Blog",
    description: "A clean and minimalist personal blog built with a headless CMS for easy content management. Optimized for performance and SEO.",
    image: {
      id: "blog-platform",
      imageHint: "blog website"
    },
    tags: ["Gatsby", "GraphQL", "Contentful", "Styled Components"],
    liveUrl: "#",
    repoUrl: "#",
  },
];

export const skills = {
  frontend: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Vue.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "Python",
    "Django",
    "PostgreSQL",
    "MongoDB",
    "Firebase",
  ],
  tools: ["Git", "Docker", "Webpack", "Vite", "Figma", "Jira"],
};
