export interface ClubEvent {
  slug: string;
  title: string;
  kind: string;
  /** ISO start date. Leave it out while the date is to be announced. */
  start?: string;
  /** The date as people read it. */
  when: string;
  duration?: string;
  summary: string;
  topics: string[];
  poster?: string;
  link?: { href: string; label: string };
  facts?: { label: string; value: string }[];
  results?: { place: string; project: string; team: string; about: string }[];
  lineup?: { title: string; about: string }[];
}

/** Newest first. */
export const EVENTS: ClubEvent[] = [
  {
    slug: 'sandbox-v3',
    title: 'SandBox v3.0',
    kind: 'Cybersecurity hackathon',
    when: '2027, dates to be announced',
    duration: '24 hours',
    summary:
      '24 hours to break things and build them back safer. A free, national-level cybersecurity hackathon, back for its third edition.',
    topics: ['Build', 'Break', 'Experiment', 'Repeat'],
    link: { href: 'https://sandbox.aegisclub.site', label: 'Open the SandBox site' },
  },
  {
    slug: 'sandbox-v2',
    title: 'SandBox v2.0',
    kind: 'Cybersecurity hackathon',
    start: '2026-03-07',
    when: '7–8 March 2026',
    duration: '24 hours',
    summary:
      'The 24-hour hackathon returned for a second edition, with teams building and defending security-focused projects overnight.',
    topics: ['Web security', 'Networking', 'System hardening'],
    poster: 'https://res.cloudinary.com/dbe8rhiyq/image/upload/v1771050995/Sandboxv2.0_f9wigw.jpg',
    link: { href: 'https://aegis-sandbox-v.devfolio.co/overview', label: 'See it on Devfolio' },
  },
  {
    slug: 'glitchcraft-2',
    title: 'GlitchCraft 2.0',
    kind: 'Tech fest',
    start: '2026-03-05',
    when: '5–6 March 2026',
    summary: 'Decode the glitch. Defend the future. Seven contests that mix technical skill with creative expression.',
    topics: ['Cryptography', 'Pattern analysis', 'Logic puzzles', 'Reverse thinking'],
    poster: 'https://res.cloudinary.com/dbe8rhiyq/image/upload/v1771049745/Gc26_vcl7db.jpg',
    lineup: [
      { title: 'Decipher Blitz', about: 'Standard CTF and a rapid-fire challenge, raced against the clock.' },
      { title: 'Valorant Battle', about: 'A competitive 5v5 tournament.' },
      { title: 'Last Squad Standing', about: 'A BGMI contest for full squads.' },
      { title: 'Escape the Enigma', about: 'An escape room of puzzles, hidden clues, and a timer.' },
      { title: 'Lens & Lore', about: 'Two hours to shoot a visual story of the campus.' },
      { title: 'Pitch Pe Paisa', about: 'An IPL-style player auction with a virtual budget.' },
      { title: 'Popcorn Panic', about: 'A movie and series quiz.' },
    ],
  },
  {
    slug: 'internal-ctf',
    title: 'Aegis Internal CTF',
    kind: 'Capture the flag',
    start: '2025-09-18',
    when: '18 September 2025',
    duration: '6 hours',
    summary:
      'A club CTF for 2nd and 3rd year students, with real-world challenges that reward problem-solving, teamwork, and practical security awareness.',
    topics: ['Cryptography', 'Web exploitation', 'Forensics', 'Reverse engineering'],
  },
  {
    slug: 'sandbox-v1',
    title: 'SandBox v1.0',
    kind: 'Cybersecurity hackathon',
    start: '2025-03-01',
    when: '1–2 March 2025',
    duration: '24 hours',
    summary:
      'Students from across the country came together to collaborate, innovate, and build security-focused solutions under real-world constraints.',
    topics: ['Web security', 'Networking', 'System hardening'],
    poster: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769298651/aegis/events/sandbox.jpg',
    link: { href: 'https://aegis-sandbox.devfolio.co/overview', label: 'See it on Devfolio' },
    facts: [
      { label: 'Participants', value: '240+' },
      { label: 'Projects', value: '48+' },
      { label: 'Prize pool', value: '₹65,000+' },
    ],
    results: [
      {
        place: '1st',
        project: 'MalBox',
        team: 'DedSec',
        about: 'AI-powered malware sandbox for safe execution, classification, and threat detection.',
      },
      {
        place: '2nd',
        project: 'Binary Betrayal',
        team: 'GrenckDevs',
        about: 'Interactive 3D game teaching ethical hacking through real-world scenarios.',
      },
      {
        place: '3rd',
        project: 'Sentinel',
        team: 'RecycleWin',
        about: 'Developer-first ecosystem for writing vulnerability-free, secure-by-default code.',
      },
    ],
  },
  {
    slug: 'glitchcraft-2025',
    title: 'GlitchCraft 2025',
    kind: 'Tech fest',
    start: '2025-02-27',
    when: '27–28 February 2025',
    summary:
      'A multi-disciplinary festival that celebrates innovation, technical prowess, and creative expression, from CTFs to art.',
    topics: ['Cryptography', 'Pattern analysis', 'Logic puzzles', 'Reverse thinking'],
    poster: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769299403/aegis/events/glitchcraft.jpg',
    facts: [
      { label: 'Contests', value: '6' },
      { label: 'Teams', value: '50+' },
      { label: 'Prize pool', value: '₹10,000+' },
    ],
    lineup: [
      { title: 'Decipher Blitz', about: 'Standard CTF and rapid-fire battles.' },
      { title: 'BGMI Battle Blitz', about: 'Squad mode survival.' },
      { title: 'Escape the Enigma', about: 'Intricate puzzles against the clock.' },
      { title: 'CineMania', about: 'A movie and series quiz for binge-watchers.' },
      { title: 'Hack-A-Note', about: 'Solo or instrumental performances on the main stage.' },
      { title: 'Reelity Show', about: 'Shoot and edit a 30-second reel.' },
    ],
  },
  {
    slug: 'decipher',
    title: 'Decipher',
    kind: 'Capture the flag',
    start: '2024-07-10',
    when: '10 July 2024',
    duration: '8 hours',
    summary:
      'A capture the flag event open to all students, hosted by the Department of CSE (Cyber Security). In the world of cyber, the flag is the prize.',
    topics: ['CTF challenges', 'Brain teasers', 'Problem solving'],
    poster: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769352096/aegis/events/decipher.jpg',
  },
];

export const isUpcoming = (event: ClubEvent) => {
  // An event stays "upcoming" until the end of its start day.
  return !event.start || new Date(`${event.start}T23:59:59+05:30`).getTime() >= Date.now();
};
