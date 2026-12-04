/**
 * ─── Your personal details ───────────────────────────────────────────────
 * Everything marked TODO is a placeholder. Replace it with your real value.
 * While running `npm run dev`, placeholder links get a small yellow "TODO"
 * flag on the page so you can find them quickly.
 */
export const profile = {
  name: 'Pawan Suthar',
  firstName: 'Pawan',
  role: 'Full-Stack Developer',
  tagline: 'I build web and mobile applications, from the database to the last pixel.',
  intro:
    'I design and develop full-stack products with React, Node.js, Express and PostgreSQL, and ship MERN apps that are fast, clear and pleasant to use.',
  location: 'India', // TODO: refine, e.g. "Mumbai, India"
  timezone: 'Asia/Kolkata', // used by the live clock in the hero
  education: 'B.E. Computer Engineering',
  currentRole: 'Treasurer at CSI ACE',
  status: 'Open to internships & collaborations', // TODO: edit or set to ''

  // TODO: replace these three with your real links
  email: 'pawansuthar@gmail.com',
  github: 'https://github.com/Pawan06092005',
  linkedin: 'https://www.linkedin.com/in/pawan-suthar-240816373',
}

/**
 * About section. The lead sentence is built as:
 *   "I'm {firstName} [photo] {leadMiddle} [icon] {leadEnd} [icon]."
 */
export const about = {
  photo: 'assets/profile/imgpawan.jpeg',
  leadMiddle: 'a full-stack developer from India who gets excited',
  leadEnd: 'about turning messy problems into simple software',
  paragraphs: [
    'Most of my work lives across the stack: React interfaces on the front, Node.js and Express services in the middle, and PostgreSQL or MongoDB underneath. I build for both the web and mobile.',
    "I like problems that need some untangling. Whether it's a shop's inventory, a campus's records or a pile of saved links, the goal is the same: make it simple for the people who use it every day.",
  ],
  // Tilted sticky notes under the text
  notes: [
    "Currently, I'm studying B.E. Computer Engineering and serving as the Treasurer at CSI ACE.",
    "I'm always picking up something new: a framework, a pattern, or a better way to structure a codebase.",
  ],
  // Dark code sticker above the photo. Plain text; keep lines short (~32 chars).
  code: `
// about.js
const me = 'Pawan'
const from = 'India'
const work = ['web', 'mobile']
while (curious) learn(me)
`,
}
