import { title } from "framer-motion/client";
import backend from "../assets/backend.png";
import mobile from "../assets/mobile.png";
import creator from "../assets/creator.png";
import web from "../assets/web.png";
import javascript from "../assets/javascript.png";
import typescript from "../assets/typescript.png";
import css from "../assets/css.png";
import html from "../assets/html.png";
import reactjs from "../assets/reactjs.png";
import redux from "../assets/redux.png";
import tailwind from "../assets/tailwind.png";
import nodejs from "../assets/nodejs.png";
import mongodb from "../assets/mongodb.png";
import git from "../assets/git.png";
import figma from "../assets/figma.png";
import docker from "../assets/docker.png";
import matrix from "../assets/matrix.png";
import aledin from "../assets/aledin.png";
import agromall from "../assets/agromall.png";
import captain from "../assets/captain.png";
import bachel from "../assets/bachel.png";
import promptu from "../assets/promptu.png";
import cread from "../assets/cread.png";
import banza from "../assets/banza.png";
import threejs from "../assets/threejs.svg";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];
const services = [
  {
    title: "Full Stack Web Developer",
    icon: web,
  },

  {
    title: "Cyber Security Expert",
    icon: mobile,
  },
  {
    title: "Data Scientist",
    icon: creator,
  },
  {
    title: "Web Designer",
    icon: backend,
  },
  {
    title: "Network & Protocol Engineer",
    icon: creator,
  },
  {
    title: "Linux Kernel & Systems Engineer",
    icon: creator,
  },
  {
    title: "Database & Storage Engine Developer",
    icon: creator,
  },
  {
    title: "Compiler, Runtime & AI Accelerator Engineer",
    icon: creator,
  },
];
const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: " Full Stack Software Engineer",
    company_name: " Captain Consult",
    icon: captain,
    iconBg: " #383E56",
    date: " January 2025 -  2026",
    points: [
      "  Led the development of CIVAS Application using nextjs, reactjs, Typescript, python, AWS, cloudinary, prisma, postgreSQL, resulting in a 100% increase in task automation.",
      "Architected a scalable backend API that handled multiple concurrent requests with sub-100ms latency.",
      "Architected and migrated a monolithic SPA to Next.js App Router utilizing React Server Components, Streaming, and granular caching, improving Largest Contentful Paint by 48% and cutting client bundle size by 37%  ",
      "Designed end-to-end-type-safe mutations using Next.js Server Actions and Zod validation, eliminating boilerplate REST endpoints while enforcing role-based access control across 40+ enterprise tenant routes. ",
    ],
  },
  {
    title: " Full Stack Web Developer",
    company_name: " Aledin",
    icon: aledin,
    iconBg: " #383E56",
    date: " March 2022 - December 2024",
    points: [
      "  Developing and maintaining, websites and web applications using React.js, Next.js, Javascript, Python, Java, Node.js, Django, and other related technologies",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products",
      "Engineered a real-time analytics and operation dashboard serving 85000+ monthly active users using Next.js, tRPC, and Server-Sent Events with sub-150ms p95 API response times",
      "Refactored N+1 ORM queries and implemented composite PostgreSQL indexes alongside Redis read-through caching, reducing peak database CPU utilization by 52%.",
    ],
  },
  {
    title: " Software Developer",
    company_name: " Agromall",
    icon: agromall,
    iconBg: " #E6DEDD",
    date: " Jan 2021 - Feb 2022",
    points: [
      "  Developed and launched 10+ production client web application with SEO-optimized SSR/SSG architectures, achieving 95+ Google Lighthouse perfomance and accessibility scores",
      "Created a reusable internal component library in Typescript and Tailwind CSS, accelerating feature delivery across 3 product squads by approximately 30%",
      "Partnered with UI/UX and graphic designers to turn wireframes and prototypes into working screens",
      "Wrote server side code to process requests and business rules.",
    ],
  },
  {
    title: " Web Developer",
    company_name: " Bachel Conglomerates",
    icon: bachel,
    iconBg: "  #383E56",
    date: " Jan 2019 - Jan 2021",
    points: [
      " Created APIs so the front end could talk to the backend, and connected third-party services such as payment gateways or authentication providers ",
      "Designed schemas, wrote queries, and maintained relational(SQL) and non-relational(NoSQL) databases and caching layers to store and retrieve data reliably",
      "Implementing responsive design and ensuring cross-browser compatibility",
      "Participating in code reviews and providing constructive feedbacks to other developers",
    ],
  },
  {
    title: " Full stack Developer",
    company_name: " Matrix holmes",
    icon: matrix,
    iconBg: "   #E6DEDD",
    date: " Feb 2018 - Dec 2018",
    points: [
      "  Ran unit, integration, and end-to-end tests to catch bugs, fixed security and performance issues, and kept app stable",
      "Pushed updates to servers and cloud environments, monitored uptime and load times, and handled ongoing maintenance ",
      "Took part in agile sprints, code reviews, and planning sessions while keeping technical documentation up to date",
    ],
  },
];
const testimonials = [
  {
    testimonial:
      " I thought it was impossible to make a website as beautiful as our product, but Williams prove me wrong",
    name: " Sara Oladipupo",
    designation: "CFO",
    company: " JIGGA",
    image: " https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      " I have never met a web developer who cares about their clients' success like Williams does",
    name: " Chris Benjamin",
    designation: "COO",
    company: " DEF Corp",
    image: " https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      " After Williams optimized our website, our traffic increased by 50%, we can't thank them enough",
    name: " James Wang",
    designation: "CTO",
    company: " Jagz Entertainment",
    image: " https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Promptu",
    description:
      "Web-based platform that allows users to search, prompts, providing a convenient and efficient way of getting updates for your field of choice.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: promptu,
    source_code_link: "https://github.com/BoardMaths/promptu",
  },
  {
    name: "CIVAS",
    description:
      "The all-in-one platform for modern companies to manage workers, projects, and documents with unprecedented ease and security.",
    tags: [
      {
        name: "PostGreSQL",
        color: "blue-text-gradient",
      },
      {
        name: "Typescript",
        color: "green-text-gradient",
      },
      {
        name: "prisma",
        color: "pink-text-gradient",
      },
    ],
    image: captain,
    source_code_link: "https://github.com/BoardMaths/civas",
  },
  {
    name: "Banza",
    description:
      "A comprehensive commercial platform that allow users to shop online, and offers currated recommendations for popular goods.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: banza,
    source_code_link: "https://github.com/BoardMaths/Banza",
  },
  {
    name: "cread",
    description:
      "Web application that allows users to trade, view trading trends, and make informed decisions based on market trends.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: cread,
    source_code_link: "https://github.com/BoardMaths/cread",
  },
];

export { services, technologies, experiences, testimonials, projects };
