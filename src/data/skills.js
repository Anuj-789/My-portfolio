
import {
  Code2,
  Layout,
  Server,
  Database,
  Plug,
  GitBranch,
  Brain,
  Link2,
  FlaskConical,
} from 'lucide-react';

import {
  SiJavascript,
  SiPython,
  SiReact,
  SiEjs,
  SiTailwindcss,
  SiBootstrap,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiPostman,
  SiDocker,
} from 'react-icons/si';

import { FaHtml5, FaCss3Alt } from 'react-icons/fa';

// ---------- Technical Skills ----------
export const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    items: ['JavaScript', 'Python'],
  },
  {
    title: 'Frontend Development',
    icon: Layout,
    items: ['HTML5', 'CSS3', 'React.js', 'EJS', 'Tailwind CSS', 'Bootstrap', 'Redux'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    items: ['Node.js', 'Express.js'],
  },
  {
    title: 'Databases',
    icon: Database,
    items: ['MongoDB', 'PostgreSQL', 'MongoDB Atlas'],
  },
  {
    title: 'API & Testing',
    icon: Plug,
    items: ['REST API Development', 'API Integration', 'API Testing', 'Postman'],
  },
  {
    title: 'Tools & Core Concepts',
    icon: GitBranch,
    items: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'Docker',
      'Data Structures and Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
    ],
  },
  {
    title: 'Other Technologies',
    icon: Brain,
    items: ['Artificial Intelligence (AI)'],
  },
];

// ---------- Tech Stack Showcase ----------
export const techStackGroups = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC' },
      { name: 'EJS', icon: SiEjs, color: '#B4CA65' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express.js', icon: SiExpress, color: null },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
    ],
  },
  {
    title: 'Database',
    items: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MongoDB Atlas', icon: SiMongodb, color: '#13AA52' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: null },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    ],
  },
  {
    title: 'API',
    items: [
      { name: 'API Development', icon: Plug, color: null },
      { name: 'API Integration', icon: Link2, color: null },
      { name: 'API Testing', icon: FlaskConical, color: null },
    ],
  },
];
