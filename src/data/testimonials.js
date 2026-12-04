/**
 * ─── Testimonials ───────────────────────────────────────────────────────
 * Only real quotes from real people belong here (ask them first!).
 *
 * Entries with `sample: true` are templates. They render during
 * `npm run dev` (with a TODO flag) so you can see the layout, but they are
 * HIDDEN in production builds until you fill them in and delete `sample`.
 * If no real entries exist, the whole section is hidden in production.
 *
 * Short quotes (one or two sentences) look best on the cards.
 *
 *  role      e.g. 'Deputy Secretary, CSI ACE'
 *  location  optional second line, e.g. 'Mumbai, India'
 *  org       optional name shown in the pill at the top right
 *  orgLogo   optional logo path inside /public, shown in that pill instead of text
 *  avatar    optional photo path inside /public, e.g. 'assets/testimonials/yashwant.jpg'.
 *            Without one, the person's initials are shown.
 */
export const testimonials = [
  {
    id: 'sample-mentor',
    sample: true,
    quote: 'A short, genuine line about working with you.',
    name: 'Person name',
    role: 'Mentor, Organisation',
    location: 'City, Country',
    org: 'Organisation',
    orgLogo: '',
    avatar: '',
  },
  {
    id: 'sample-teammate',
    sample: true,
    quote: 'What a teammate said about collaborating with you.',
    name: 'Person name',
    role: 'Teammate, Project or event',
    location: 'City, Country',
    org: 'Project',
    orgLogo: '',
    avatar: '',
  },
  {
    id: 'sample-chapter',
    sample: true,
    quote: 'A line from someone in the CSI ACE chapter.',
    name: 'Person name',
    role: 'Role, CSI ACE',
    location: 'City, Country',
    org: 'CSI ACE',
    orgLogo: '',
    avatar: '',
  },
]
