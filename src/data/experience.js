/**
 * ─── Experience & activities ────────────────────────────────────────────
 * Only real information belongs here.
 *
 * Entries with `sample: true` are templates. They render during
 * `npm run dev` (with a TODO flag) so you can see the layout, but they are
 * HIDDEN in production builds until you fill them in and delete `sample`.
 *
 * Every field except `id`, `type` and `title` is optional; empty ones are
 * simply not shown.
 *
 *  period        date range, e.g. 'Aug 2025 – Present'
 *  location      e.g. 'Ahmedabad, India' or 'Remote'
 *  description   one or two sentences about the role
 *  achievements  ['…'] key achievements / contributions (bullets)
 *  achievementsTitle  optional heading for that list (default 'Key Achievements')
 *  cover         optional image path inside /public, shown behind the card's header
 *  skills        ['…'] tools / skills used (small tags)
 *  links         [{ label, href }] certificate, event page, proof, etc.
 */
export const experience = [
  {
    id: 'csi-treasurer',
    type: 'Student Leadership',
    title: 'Treasurer',
    cover: 'assets/experience/csi-ace.jpeg?v=20261204',
    org: 'CSI ACE',
    period: '', // TODO: e.g. '2025 – Present'
    location: 'Mumbai, India',
    description:
      "Serving as Treasurer of CSI ACE, contributing to the student chapter's operations and financial coordination. This role involves supporting the planning and management of chapter activities while helping ensure that resources are handled responsibly and events run smoothly.",
    achievementsTitle: 'Key Responsibilities',
    achievements: [
      'Support financial planning and budget coordination for chapter activities.',
      'Assist with tracking expenses and managing event-related funds.',
      'Coordinate with committee members on financial requirements for events and initiatives.',
      'Contribute to the effective organization and execution of student chapter activities.',
    ],
    skills: [],
    links: [],
  },
  {
    id: 'education',
    type: 'Education',
    title: 'B.E. Computer Engineering',
    cover: 'assets/experience/image.png',
    org: 'Atharva College of Engineering',
    period: '2024 – 2028 · Third Year',
    location: 'Mumbai',
    description:
      'Pursuing a Bachelor of Engineering in Computer Engineering at Atharva College of Engineering, affiliated with the University of Mumbai. Focused on strengthening core computer science fundamentals and developing practical skills in software engineering, database systems, programming, and DevOps.',
    achievementsTitle: 'Academic Focus',
    achievements: [
      'Software Development: Building a strong foundation in software engineering and application development.',
      'Programming: Improving problem-solving skills, programming fundamentals, and data structures and algorithms.',
      'Database Systems: Learning database design, data management, and efficient data handling.',
    ],
    skills: [],
    links: [],
  },
  {
    id: 'artificial-arcade',
    type: 'Gaming Hackathon',
    title: 'Artificial Arcade',
    cover: 'assets/experience/artificial-arcade.jpg',
    org: '', // TODO: organiser, e.g. 'CSI ACE'
    period: 'Oct 2026',
    location: 'Mumbai',
    description:
      'Organized a gaming-focused hackathon with a focus on game development as an essential part of the software industry. As a member of the technical department, I handled technical operations and event management, while participants developed games using engines such as Unity and pushed their progress to GitHub every two hours for tracking and evaluation.',
    achievements: [
      'Contributed to the technical operations and management of an event with 140+ candidates.',
      'Coordinated a GitHub-based progress-tracking workflow with two-hour submission intervals.',
      'Helped promote awareness of game development alongside web development and AI/ML.',
      'Supported an event evaluated by industry experts.',
    ],
    skills: [],
    links: [],
  },
  {
    id: 'codecraft',
    type: 'Hackathon',
    title: 'CodeCraft',
    cover: 'assets/experience/codecraft.imj.jpeg',
    org: '', // TODO: organiser, e.g. 'CSI ACE'
    period: 'Feb 2025',
    location: 'Mumbai',
    description:
      'Helped organize CodeCraft by managing participant registrations and coordinating the technical department. The hackathon focused on AI and web development, encouraging participants to explore how technical projects can evolve into practical products and how scalable solutions are designed.',
    achievements: [
      'Managed registration-related responsibilities and supported technical department coordination.',
      'Contributed to organizing an event with 200+ participants.',
      'Gained insights into product development, real-world applications, and scalability.',
      'Supported a hackathon where projects were evaluated by industry experts.',
    ],
    skills: [],
    links: [],
  },
  {
    id: 'coming-soon',
    type: 'Experience',
    title: 'Coming Soon',
  },
]
