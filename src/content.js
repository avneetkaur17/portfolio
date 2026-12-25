// All the text and links on the site live in this file.
// To change something on the page, edit it here. App.jsx only decides how it looks.

import forkyeah from './assets/forkyeah.webp'
import nailsbyavni from './assets/nailsbyavni.webp'

export const nav = [
  { label: 'projects', href: '#work' },
  { label: 'experience', href: '#experience' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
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
    label: '01 / 03 · mobile app · hackai',
    title: 'ForkYeah',
    lede: 'Making cooking a little more rewarding. A gamified app that teaches global recipes through quests, xp, and a cultural passport.',
    facts: [
      { term: 'placement', detail: '3rd place, NRVE track at hackai utd, mar 2026' },
      { term: 'team', detail: 'four people' },
      { term: 'my part', detail: 'home, quest and profile screens, all the custom animations (xp bars, quest progress, flame pulses) and the gemini chatbot' },
      { term: 'status', detail: 'live on ios and android via expo' },
    ],
    tags: ['react native', 'expo', 'typescript', 'supabase', 'gemini api'],
    link: 'https://forkyeah-app.vercel.app/',
    image: forkyeah, // real screenshots of the home and passport screens
    imageAlt: 'ForkYeah home screen with today\'s dish and XP level, next to the passport screen with cuisine stamps',
  },
  {
    label: '02 / 03 · full-stack · ai',
    title: 'Study Notes',
    lede: 'Making it easier to learn from what you already have. Drop in a lecture, get study material back.',
    facts: [
      { term: 'input', detail: 'youtube lecture links and audio files' },
      { term: 'output', detail: 'study guides with summaries, flashcards and quizzes' },
      { term: 'how', detail: 'fastapi REST api with JWT auth, celery + redis background jobs, 5-table postgresql schema' },
      { term: 'status', detail: 'in progress since may 2026' },
    ],
    tags: ['react', 'python', 'fastapi', 'postgresql', 'celery', 'redis', 'claude api'],
    link: '', // Not live yet. Paste the link here when it is, and the link and clickable picture turn on
    image: null, // PLACEHOLDER: import study-notes.webp at the top and put it here
    imageAlt: 'Study Notes screenshot',
  },
  {
    label: '03 / 03 · website · nail art',
    title: 'Nails by Avni',
    lede: 'Tiny canvases, big personality. A portfolio site for my own nail art, designed to feel like an app on your phone.',
    facts: [
      { term: 'gallery', detail: 'my nail sets in a full-screen photo viewer with swipe and arrow-key browsing' },
      { term: 'how', detail: 'plain html, css and javascript, no frameworks' },
      { term: 'status', detail: 'live on vercel' },
    ],
    tags: ['html', 'css', 'javascript'],
    link: 'https://nailsbyavni.vercel.app',
    image: nailsbyavni, // real screenshots of the home and gallery pages
    imageAlt: 'Nails by Avni home page with a collage of nail photos, next to the gallery page',
  },
]

export const hackathons = {
  label: 'hackathons', // the number (04, 05...) is added automatically
  heading: 'more from hackathons.',
  devpost: { label: 'see all on devpost ↗', href: 'https://devpost.com/kauravneet2082' },
  items: [
    {
      name: 'TankFul',
      description:
        "A console for salt-water disposal sites that spots pump failures and leaks in sensor data, counts down to tank shutdown, finds the cheapest fix and sends it to the operator's phone to approve in time. Caught 23 of 23 events with zero false positives.",
      event: 'hackutd 2026 · eog challenge',
    },
    {
      name: 'EchoVault',
      description:
        'An AI personal finance app that matches you with a Historical Twin and warns you when your spending mirrors past financial crises. Built with React Native, Expo, the Claude API and Supabase on a team of four in under 24 hours.',
      event: 'wehack 2026',
    },
    {
      name: 'CBRExNAAN',
      description:
        "A Figma prototype of a reward system that turns coffee chats and lunch talks into points employees can redeem, designed around CBRE's values. My first hackathon.",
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
  // Repos hidden by their exact name (capital letters don't matter)
  hideRepos: ['DiagAI', 'odin-recipes', 'rock-paper-scissors', 'to-do-list'],
  profile: { label: 'see all on github ↗', href: 'https://github.com/avneetkaur17' },
}

export const experience = {
  label: 'experience',
  heading: "where i've worked.",
  items: [
    {
      date: 'incoming summer 2027',
      org: 'Fidelity Investments',
      role: 'Software Engineer Intern',
      description: '',
      bullets: [],
    },
    {
      date: 'jul – oct 2026',
      org: 'Axentra OS',
      role: 'AI Engineer Intern · Backend',
      description: "Worked on the AI assistant for Axentra's Shopify referral program, backend focus.",
      bullets: [
        'Built an AI chatbot for a Shopify referral program using Gemini API function calling, so customers can ask about their live referral codes, stats and rewards in plain language',
        'Developed FastAPI backend lookups with async SQLAlchemy over existing PostgreSQL referral data, so answers come from real account data',
        'Used function calling so the model picks the right backend query and answers only from the returned data, with system prompt rules to decline off-topic questions',
        'Built and integrated a React 19 + TypeScript chat widget into the existing frontend, tested against the live backend across 50+ query types, including edge cases and adversarial inputs',
      ],
    },
    {
      date: 'dec 2027 (expected)',
      org: 'UT Dallas',
      role: 'B.S. Computer Science',
      description: 'Relevant coursework: Data Structures & Algorithms, Database Systems, Computer Vision, Artificial Intelligence.',
      bullets: [],
    },
  ],
}

export const about = {
  label: 'about',
  text: "I enjoy turning ideas into useful, thoughtful software. I'm curious about how technology can make everyday experiences better, and I love learning by building.",
  // Matches the skills section of the resume (Dec 2026)
  skills: [
    { group: 'languages', items: 'Python, TypeScript, JavaScript, Java, C++, SQL, HTML, CSS' },
    { group: 'frameworks & libraries', items: 'React, React Native, FastAPI, Node.js, Expo, Tailwind CSS, SQLAlchemy, Axios' },
    { group: 'databases & infrastructure', items: 'PostgreSQL, Supabase, Redis, Celery, REST APIs, JWT' },
    { group: 'ai & apis', items: 'Anthropic Claude API, Google Gemini API, YouTube Transcript API, Whisper, NLP' },
    { group: 'tools & platforms', items: 'Git, GitHub, Figma, VS Code, Vercel, Render, Vite, Alembic' },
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
