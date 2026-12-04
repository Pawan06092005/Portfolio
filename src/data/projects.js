/**
 * ─── Featured projects ──────────────────────────────────────────────────
 * Add, remove or reorder objects in this array. The Projects section renders
 * whatever is here, numbered in order.
 *
 *  image     path inside /public, e.g. 'assets/projects/shopmate.png'
 *  github    repository URL. Leave '' to hide the button.
 *  live      live demo URL. Leave '' to hide the button.
 *  canvasId  optional id of a matching item in src/canvas/canvasData.js.
 *            Adds a "See on canvas" button that flies to that snapshot.
 *  metrics   optional [{ value, label }] stats shown under the description,
 *            e.g. { value: '250+', label: 'Users' }. Leave out to hide.
 *  code      optional short JS snippet shown as a tilted code card under the
 *            tech stack. Write it inside backticks; line breaks are kept.
 */
export const projects = [
  {
    id: 'shopmate',
    title: 'ShopMate',
    category: 'Retail operations',
    description:
      'Shop management in one place: inventory, billing, supplier management and a customer ledger for tracking dues and payments.',
    // From the app itself; swap in real usage numbers when you have them.
    metrics: [
      { value: '9', label: 'Modules in one dashboard' },
      { value: '5', label: 'One-click quick actions' },
      { value: '5', label: 'Ways to search a product' },
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL'], // TODO: confirm stack
    image: 'assets/projects/shopmate.png',
    accent: '#ecb22e',
    github: '', // TODO
    live: '', // TODO
    canvasId: 'snap-shopmate',
    code: `// shopmate.js
const shop = 'Sanwarya Electric';
const features = ['inventory', 'billing',
                  'khata'];

manage(shop, features);`,
  },
  {
    id: 'campusaum',
    title: 'CampusAum',
    category: 'Campus management',
    description:
      'A system for managing student and professor information, keeping academic records organised and easy to find.',
    metrics: [
      { value: '250+', label: 'Users' },
      { value: '70%', label: 'Increase in automation of attendance' },
      { value: '3x', label: 'Website engagement' },
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'], // TODO: confirm stack
    image: 'assets/projects/campusaum.svg',
    accent: '#36c5f0',
    github: '',
    live: '',
    canvasId: 'snap-campusaum',
    code: `// campusaum.js
const campus = 'connected';
const records = ['students', 'professors'];

organize(campus, records);`,
  },
  {
    id: 'second-brain',
    title: 'Second Brain',
    category: 'Productivity',
    description:
      'A personal space to save links and notes, then organise them so useful ideas are easy to come back to.',
    metrics: [
      { value: '5', label: 'Content types saved' },
      { value: 'Live', label: 'YouTube & X previews' },
      { value: '1', label: 'Link to share your brain' },
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'], // TODO: confirm stack
    image: 'assets/projects/second-brain.png',
    accent: '#b196ff',
    github: '',
    live: '',
    canvasId: 'snap-second-brain',
    code: `// secondbrain.js
const save = ['tweets', 'videos'];
const action = 'capture ideas';

remember(save, action);`,
  },
  {
    id: 'ramesh-jewellers',
    title: 'Ramesh Jewellers',
    category: 'Business website',
    description:
      'A website for a jewellery shop that presents its collections and makes it simple for customers to get in touch.',
    metrics: [
      { value: '5', label: 'Pages' },
      { value: '3+', label: 'Signature collections' },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'], // TODO: confirm stack
    image: 'assets/projects/ramesh-jewellers.png',
    accent: '#ff7373',
    github: '',
    live: '',
    code: `// ramesh.js
const brand = 'Ramesh Jewellers';
const style = ['elegant', 'modern'];

showcase(brand, style);`,
  },
]
