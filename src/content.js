// All the text and links on the site live in this file.
// To change something on the page, edit it here. App.jsx only decides how it looks.

import forkyeah from './assets/forkyeah.webp'

export const nav = [
  { label: 'projects', href: '#work' },
  { label: 'experience', href: '#experience' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
  // PLACEHOLDER: put your resume at public/resume.pdf
  { label: 'resume', href: '/resume.pdf', external: true },
]

export const hero = {
  firstName: 'Avneet',
  lastName: 'Kaur',
  line1: 'computer science at ut dallas',
  line2: 'incoming software engineer intern at fidelity, summer 2027',
  button: { label: 'View projects', href: '#work' },
}

export const projects = [
  {
    label: '01 / 02 · mobile app · hackai',
    title: 'ForkYeah',
    lede: 'Making cooking a little more rewarding. A gamified app that teaches global recipes through quests, xp, and a cultural passport.',
    facts: [
      { term: 'placement', detail: '3rd place, NRVE track' },
      { term: 'team', detail: 'four people' },
      { term: 'my part', detail: 'home screen, front end and back end' },
    ],
    tags: ['react native', 'expo', 'typescript', 'firebase', 'gemini api'],
    link: 'https://forkyeah-app.vercel.app/',
    image: forkyeah, // PLACEHOLDER: stand-in mockup, swap for a real screenshot
    imageAlt: 'ForkYeah app on a phone',
  },
  {
    label: '02 / 02 · full-stack · ai',
    title: 'AI Study Notes',
    lede: 'Making it easier to learn from what you already have. Drop in a lecture, get study material back.',
    facts: [
      { term: 'input', detail: 'youtube lectures and audio files' },
      { term: 'output', detail: 'summaries, flashcards and quizzes' },
      { term: 'how', detail: 'async background jobs, REST api, JWT auth' },
    ],
    tags: ['react', 'python', 'fastapi', 'postgresql', 'celery', 'redis', 'claude api'],
    link: '', // PLACEHOLDER: no live link yet. Leave empty and the link and click are hidden
    image: null, // PLACEHOLDER: import study-notes.webp at the top and put it here
    imageAlt: 'AI Study Notes screenshot',
  },
]

export const hackathons = {
  label: 'hackathons', // the number (03, 04...) is added automatically
  heading: 'more from hackathons.',
  devpost: { label: 'see all on devpost ↗', href: 'https://devpost.com/kauravneet2082' },
  items: [
    {
      name: 'Tankful',
      // PLACEHOLDER: real description to come
      description: 'Built for EOG\'s "Beat the Shutdown" challenge at HackUTD 2026. Real description to come.',
      event: 'hackutd 2026 · eog challenge',
    },
    {
      name: 'EchoVault',
      // PLACEHOLDER: real description to come
      description: 'Short description of what I built goes here.',
      event: 'wehack 2026',
    },
    {
      name: 'CBRExNAAN',
      // PLACEHOLDER: real description to come
      description: 'Description to come.',
      event: 'uxperience 2025',
    },
  ],
}

// Live list of public repos, loaded from GitHub when the page opens.
// Forks are skipped. If GitHub can't be reached, this whole section is hidden.
export const github = {
  label: 'github',
  heading: 'latest on github.',
  username: 'avneetkaur17',
  limit: 6,
  // Repos whose name contains any of these words are never shown
  hide: ['kanban', 'portfolio'],
  profile: { label: 'see all on github ↗', href: 'https://github.com/avneetkaur17' },
}

export const experience = {
  label: 'experience',
  heading: "where i've worked.",
  items: [
    {
      date: 'summer 2027',
      org: 'Fidelity Investments',
      role: 'Software Engineer Intern · Leap program',
      description: 'Westlake, Texas campus, ten weeks on site, June 7 to August 13, 2027.',
      bullets: [],
    },
    {
      date: 'jul – oct 2026',
      org: 'Axentra OS',
      role: 'AI Engineer Intern · Backend',
      description: "Worked on the AI assistant for Axentra's Shopify referral program, backend focus.",
      bullets: [
        'Built a Gemini API chatbot using function calling, grounded in live referral data',
        'Wrote the FastAPI lookups it calls, with async SQLAlchemy on PostgreSQL',
        'Built the React 19 and TypeScript chat widget',
        'Tested 50+ query types',
      ],
    },
    {
      date: 'dec 2027 (expected)',
      org: 'UT Dallas',
      role: 'B.S. Computer Science',
      description: '',
      bullets: [],
    },
  ],
}

export const about = {
  label: 'about',
  text: "I enjoy turning ideas into useful, thoughtful software. I'm curious about how technology can make everyday experiences better, and I love learning by building.",
  // PLACEHOLDER: skills list not confirmed yet, review together at the end
  skills: [
    { group: 'languages', items: 'Python, TypeScript, JavaScript, Java, C++, SQL' },
    { group: 'frameworks', items: 'React, React Native, FastAPI, Node.js, Expo' },
    { group: 'data and ai', items: 'PostgreSQL, Firebase, Redis, Celery, Gemini, Claude API' },
    { group: 'tools', items: 'Git, GitHub, Figma, Vite, Vercel' },
  ],
}

export const contact = {
  label: 'contact',
  heading: "let's connect.",
  email: 'Kauravneet2082@gmail.com',
  links: [
    { label: 'email ↗', href: 'mailto:Kauravneet2082@gmail.com' },
    { label: 'linkedin ↗', href: 'https://www.linkedin.com/in/avneet-kaur-434291241' },
    { label: 'github ↗', href: 'https://github.com/avneetkaur17' },
    { label: 'devpost ↗', href: 'https://devpost.com/kauravneet2082' },
  ],
}

export const footer = '© 2026 avneet kaur'
