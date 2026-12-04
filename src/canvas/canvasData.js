/**
 * ─── Canvas items ───────────────────────────────────────────────────────
 * Every object on the interactive canvas comes from this array. To add a
 * certificate, drop the image in /public/assets/certificates/ and add an
 * object below. No component code needs to change.
 *
 * Fields
 *  id          unique string (also the key for saved positions)
 *  category    'certificate' | 'achievement' | 'project' | 'note' | 'links'
 *  title       shown on the card and in the preview
 *  image       path inside /public (or a full https:// URL). Optional for
 *              achievements and notes.
 *  file        optional original document (PDF, full-res image, Credly URL…)
 *              opened by "Open original" in the preview. Falls back to image.
 *  description short text, shown in the preview
 *  issuer      who issued it (certificates/achievements)
 *  date        free text, e.g. 'Mar 2025'
 *  initialX/Y  starting position in canvas units (top-left corner)
 *  width/height card size in canvas units
 *  rotation    optional tilt in degrees (keep it small: -6 … 6)
 *  color       optional accent / background (achievements, notes)
 *  link        optional external link (projects: live demo or repo)
 *  sample      true = placeholder content. Shows a "sample" tag during
 *              `npm run dev` only. Delete the flag once it is real.
 *
 * Canvas units are pixels at 100% zoom. The visible area is fitted
 * automatically, so you can place things anywhere roughly within
 * 0–2600 × 0–1700 and use "Fit all" to see everything.
 */
export const canvasItems = [
  // ── Notes & profile cards ───────────────────────────────────────────
  {
    id: 'note-hello',
    category: 'note',
    title: "hi, i'm pawan!",
    description:
      'This is my workspace. Drag anything around. Your layout is saved in this browser, and Reset puts everything back.',
    initialX: 1060,
    initialY: 640,
    width: 280,
    height: 240,
    rotation: -3,
    color: '#f8f47c',
  },
  {
    id: 'card-links',
    category: 'links',
    title: 'Find me online',
    description: 'GitHub, LinkedIn and email.',
    initialX: 1420,
    initialY: 700,
    width: 280,
    height: 220,
    rotation: 2,
  },
  {
    id: 'note-stack',
    category: 'note',
    title: 'daily stack',
    description: 'React · Node.js · Express · PostgreSQL · MongoDB · Tailwind CSS',
    initialX: 1120,
    initialY: 960,
    width: 260,
    height: 190,
    rotation: 4,
    color: '#a4e5f8',
  },

  // ── Certificates ────────────────────────────────────────────────────
  {
    id: 'cert-1',
    category: 'certificate',
    title: 'Web Development',
    issuer: 'Issuer name',
    date: 'Month Year',
    description: 'Replace this sample with a real certificate image and its details.',
    image: 'assets/certificates/certificate-1.svg',
    file: '',
    initialX: 120,
    initialY: 160,
    width: 340,
    height: 300,
    rotation: -4,
    sample: true,
  },
  {
    id: 'cert-2',
    category: 'certificate',
    title: 'React.js',
    issuer: 'Issuer name',
    date: 'Month Year',
    description: 'Replace this sample with a real certificate image and its details.',
    image: 'assets/certificates/certificate-2.svg',
    initialX: 540,
    initialY: 90,
    width: 340,
    height: 300,
    rotation: 3,
    sample: true,
  },
  {
    id: 'cert-3',
    category: 'certificate',
    title: 'Databases & SQL',
    issuer: 'Issuer name',
    date: 'Month Year',
    description: 'Replace this sample with a real certificate image and its details.',
    image: 'assets/certificates/certificate-3.svg',
    initialX: 150,
    initialY: 600,
    width: 340,
    height: 300,
    rotation: 2,
    sample: true,
  },
  {
    id: 'cert-4',
    category: 'certificate',
    title: 'Data Structures in C++',
    issuer: 'Issuer name',
    date: 'Month Year',
    description: 'Replace this sample with a real certificate image and its details.',
    image: 'assets/certificates/certificate-4.svg',
    initialX: 600,
    initialY: 880,
    width: 340,
    height: 300,
    rotation: -2,
    sample: true,
  },

  // ── Achievements ────────────────────────────────────────────────────
  {
    id: 'ach-csi',
    category: 'achievement',
    title: 'Treasurer, CSI ACE',
    issuer: 'CSI ACE',
    date: '', // TODO: add tenure
    description: 'Serving as Treasurer of the CSI ACE student chapter.',
    initialX: 1020,
    initialY: 150,
    width: 300,
    height: 220,
    rotation: -5,
    color: '#ecb22e',
  },
  {
    id: 'ach-hackathon',
    category: 'achievement',
    title: 'Hackathon participation',
    issuer: 'Event name',
    date: 'Month Year',
    description: 'Replace with a hackathon or technical event you took part in.',
    image: 'assets/achievements/achievement-1.svg',
    initialX: 1400,
    initialY: 120,
    width: 300,
    height: 300,
    rotation: 3,
    color: '#b196ff',
    sample: true,
  },
  {
    id: 'ach-award',
    category: 'achievement',
    title: 'Award or recognition',
    issuer: 'Awarded by',
    date: 'Month Year',
    description: 'Replace with an award, rank or recognition.',
    initialX: 1110,
    initialY: 400,
    width: 270,
    height: 215,
    rotation: 2,
    color: '#2fbc81',
    sample: true,
  },

  // ── Project snapshots ───────────────────────────────────────────────
  {
    id: 'snap-shopmate',
    category: 'project',
    title: 'ShopMate',
    description: 'Inventory, billing, supplier management and customer ledger.',
    image: 'assets/projects/shopmate.png',
    link: '',
    initialX: 1800,
    initialY: 140,
    width: 420,
    height: 330,
    rotation: -2,
  },
  {
    id: 'snap-campusaum',
    category: 'project',
    title: 'CampusAum',
    description: 'Managing student and professor information.',
    image: 'assets/projects/campusaum.svg',
    link: '',
    initialX: 1820,
    initialY: 560,
    width: 420,
    height: 330,
    rotation: 3,
  },
  {
    id: 'snap-second-brain',
    category: 'project',
    title: 'Second Brain',
    description: 'Organising saved links and notes.',
    image: 'assets/projects/second-brain.png',
    link: '',
    initialX: 1480,
    initialY: 1000,
    width: 420,
    height: 330,
    rotation: -3,
  },
  {
    id: 'snap-ramesh',
    category: 'project',
    title: 'Ramesh Jewellers',
    description: 'Website for a jewellery shop.',
    image: 'assets/projects/ramesh-jewellers.png',
    link: '',
    initialX: 1980,
    initialY: 980,
    width: 420,
    height: 330,
    rotation: 2,
  },
]

/** Labels + colors per category, used by the legend and card chips. */
export const categoryMeta = {
  certificate: { label: 'Certificates', color: '#36c5f0' },
  achievement: { label: 'Achievements', color: '#ecb22e' },
  project: { label: 'Projects', color: '#ff7373' },
  note: { label: 'Notes', color: '#2fbc81' },
  links: { label: 'Links', color: '#111212' },
}
