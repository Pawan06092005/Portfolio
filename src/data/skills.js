/**
 * Skill groups rendered by src/sections/Skills.jsx.
 * `icon` is a key of the ICONS map in Skills.jsx (lucide-react icons).
 * Each item is { name, logo }. `logo` is a devicon slug
 * (https://devicon.dev, e.g. 'react/react-original') or a key of the
 * FALLBACK_ICONS map in Skills.jsx for tools devicon doesn't cover.
 * No percentages or ratings, just the tools you actually use.
 */
export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'frontend',
    color: 'var(--color-sky)',
    description: 'Building modern, responsive and accessible interfaces for the web and mobile.',
    items: [
      { name: 'HTML', logo: 'html5/html5-original' },
      { name: 'CSS', logo: 'css3/css3-original' },
      { name: 'JavaScript', logo: 'javascript/javascript-original' },
      { name: 'React.js', logo: 'react/react-original' },
      { name: 'Tailwind CSS', logo: 'tailwindcss/tailwindcss-original' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'backend',
    color: 'var(--color-mint)',
    description: 'Handling business logic, APIs and secure authentication.',
    items: [
      { name: 'Node.js', logo: 'nodejs/nodejs-original' },
      { name: 'Express.js', logo: 'express/express-original' },
      { name: 'REST APIs', logo: 'api' },
      { name: 'JWT', logo: 'key' }, // TODO: remove if you don't use it
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    color: 'var(--color-lilac)',
    description: 'Storing and managing data efficiently with reliable, scalable solutions.',
    items: [
      { name: 'PostgreSQL', logo: 'postgresql/postgresql-original' },
      { name: 'MongoDB', logo: 'mongodb/mongodb-original' },
      { name: 'SQL', logo: 'sql' },
      { name: 'Prisma', logo: 'prisma/prisma-original' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'programming',
    color: 'var(--color-sun)',
    description: 'Writing clean, efficient and maintainable code to solve real-world problems.',
    items: [
      { name: 'C++', logo: 'cplusplus/cplusplus-original' },
      { name: 'JavaScript', logo: 'javascript/javascript-original' },
      { name: 'TypeScript', logo: 'typescript/typescript-original' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'tools',
    color: 'var(--color-coral)',
    description: 'Tools that help me code, collaborate, ship and stay productive.',
    items: [
      { name: 'Git', logo: 'git/git-original' },
      { name: 'GitHub', logo: 'github/github-original' },
      { name: 'VS Code', logo: 'vscode/vscode-original' },
      { name: 'Antigravity', logo: 'antigravity/antigravity-original' },
      { name: 'Figma', logo: 'figma/figma-original' },
      { name: 'Postman', logo: 'postman/postman-original' }, // TODO: remove if you don't use it
    ],
  },
  {
    id: 'others',
    title: 'Others',
    icon: 'others',
    color: 'var(--color-sky-soft)',
    description: 'Exploring new technologies and constantly learning to grow as a developer.',
    // TODO: keep only what you actually use
    items: [
      { name: 'Linux', logo: 'linux/linux-original' },
      { name: 'Firebase', logo: 'firebase/firebase-original' },
      { name: 'Docker', logo: 'docker/docker-original' },
    ],
  },
]
