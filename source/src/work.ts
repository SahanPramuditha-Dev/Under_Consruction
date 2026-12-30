/** The projects on the computer in my room. Their dates and commits come from GitHub: see scripts/work.mjs. */
export const OWNER = 'SahanPramuditha-Dev';

export const KINDS = { apps: 'Apps', websites: 'Websites', security: 'Security', ai: 'AI', '3d': '3D', systems: 'Networks and systems' } as const;
export interface Project {
  id: string;
  name: string;
  kind: keyof typeof KINDS;
  /** Public repositories only. The first one is the main one. Without any, the project is left out of the list of latest changes. */
  repos: string[];
  /** One line for the list. */
  short: string;
  text: string;
  made: string;
  /** The colour the screen takes on while this project is shown. */
  tint: string;
  /** What each picture shows. They are src/work/<id>-1.webp, <id>-2.webp and so on. */
  pictures: string[];
  /** What its phone view shows. The picture is src/work/<id>-phone.webp. */
  phone?: string;
  /** A short silent film to start with, from src/work/<id>-0.mp4. */
  film?: string;
  links: { label: string; href: string }[];
}

const code = (repo: string, label = 'See the code') => ({ label, href: `https://github.com/${OWNER}/${repo}` });

export const PROJECTS: Project[] = [
  {
    id: 'istore', tint: '#8f86ff', name: 'E Store ERP', kind: 'apps', repos: ['I-Store-Website', 'I-Store-Customer-Portal'],
    short: 'Runs a phone shop, from the till to the repair bench',
    text: 'Billing, stock, repairs, returns and warranties for a mobile phone shop, in one Windows app. Customers get their own portal to look up what they bought.',
    made: 'FastAPI, React, Electron, PostgreSQL',
    pictures: ['A week of sales', 'A sale at the counter', 'Repair jobs, from received to handed over', 'The day at a glance'],
    phone: 'A customer’s bills, in the portal',
    links: [code('I-Store-Website', 'Shop code'), code('I-Store-Customer-Portal', 'Customer portal code')],
  },
  {
    id: 'city', tint: '#f2a65e', name: 'This city', kind: '3d', repos: ['Under_Consruction'],
    short: 'The place you are standing in',
    text: 'My website, as somewhere to walk around. It started as a building site on an under construction page, and I open one place at a time.',
    made: 'Three.js, TypeScript, Astro',
    pictures: ['The city from above, in its early days', 'Home, the first place to open', 'The kitchen, where coffee comes first', 'My room, where you are sitting now'],
    links: [code('Under_Consruction')],
  },
  {
    id: 'internshipos', tint: '#e9b872', name: 'InternshipOS', kind: 'apps', repos: ['InternshipOS'],
    short: 'A journal that keeps proof of an internship',
    text: 'Write down each day, track tasks, hours and goals, and turn it all into weekly and monthly reports. It is still in development.',
    made: 'React, TypeScript, Firebase',
    pictures: ['The front page, with a week taking shape', 'The same page after dark', 'In December, Santa flies past'],
    phone: 'The front page in December',
    links: [code('InternshipOS')],
  },
  {
    id: 'oracle', tint: '#a5bdf0', name: 'Oracle', kind: 'ai', repos: ['Oracle', 'Oracle-Companion'],
    short: 'A desktop assistant that listens, sees and answers',
    text: 'An assistant for Windows that can run its AI on the computer itself. It has a voice, camera recognition and maps, and an Android app that pairs with it.',
    made: 'React, FastAPI, Ollama, Kotlin',
    pictures: ['Today’s plans and weather', 'A conversation about the day', 'The Android app', 'Controlling the PC from a phone'],
    links: [code('Oracle', 'Desktop code'), code('Oracle-Companion', 'Android code')],
  },
  {
    id: 'sitelens', tint: '#3fcf9f', name: 'SiteLens', kind: 'security', repos: ['SiteLens'],
    short: 'Shows what a website gives away about its security',
    text: 'A browser extension that inspects the site in front of you with 58 documented checks. It shows the evidence for each one, and says so when it cannot tell.',
    made: 'TypeScript, React, Chromium extension',
    pictures: ['What one inspection found', 'Ready for the first website', 'The extension, opened over a website'],
    links: [code('SiteLens')],
  },
  {
    id: 'ipoint', tint: '#5b86ff', name: 'iPoint', kind: 'websites', repos: [],
    short: 'A website for a phone shop, designed twice: dark and light',
    text: 'A website for iPoint, a shop in Sri Lanka that sells and repairs mobile phones. I designed it twice, one dark and one light, and both are made for a phone as much as for a computer.',
    made: 'Next.js',
    pictures: ['The dark design', 'The light design', 'The repair bench, with a glass to look closer', 'Phones in the light design', 'A request that opens in WhatsApp', 'Both designs on a phone'],
    links: [{ label: 'See the dark design', href: 'https://ipointds.sahanpramuditha.com/' }, { label: 'See the light design', href: 'https://ipointcs.sahanpramuditha.com/' }],
  },
  {
    id: 'cipherone', tint: '#35d08a', name: 'CipherOne', kind: 'security', repos: ['CipherOne'],
    short: 'Checks suspicious files and links without uploading them',
    text: 'Look inside a strange attachment, take a scam link apart, or remove the hidden location from a photo. The files stay in your browser.',
    made: 'Next.js, TypeScript, WebCrypto',
    pictures: ['The workbench, ready for a file to check', 'Taking a suspicious link apart', 'Reading what a photo hides', 'Practice cases for learning'],
    phone: 'The workbench',
    links: [code('CipherOne')],
  },
  {
    id: 'nexis', tint: '#5aa2ff', name: 'Nexis', kind: 'systems', repos: ['Nexis-Web', 'Nexis-Web-Admin'],
    short: 'Finds out why your internet feels slow',
    text: 'Measures speed, delay and how a connection behaves under load, then maps mobile coverage. A second app checks the readings people send in.',
    made: 'React, TypeScript, PostGIS',
    pictures: ['The speed dial, ready to start', 'Working out how walls and distance slow the Wi-Fi', 'The control room, where readings are checked'],
    phone: 'The speed dial, ready to start',
    links: [code('Nexis-Web', 'App code'), code('Nexis-Web-Admin', 'Control room code')],
  },
  {
    id: 'armageddon', tint: '#56c5e8', name: 'Armageddon', kind: '3d', repos: ['Armageddon'],
    short: 'A naval battle on a real-time ocean',
    text: 'Fit out a fleet, leave harbour and defend it. The server decides every shot, and the ocean and ships are drawn live in the browser.',
    made: 'Three.js, React, FastAPI, WebSockets',
    pictures: ['The Sentinel by day, with a helicopter ahead', 'The same ship at sunset'],
    film: 'The Sentinel and its helicopter searching the sea at night',
    links: [code('Armageddon')],
  },
  {
    id: 'studyos', tint: '#3db4f5', name: 'StudyOS', kind: 'apps', repos: ['StudyOS'],
    short: 'Courses, deadlines and notes in one place',
    text: 'A workspace for students, with courses, grades, a planner and an AI study assistant called Orion.',
    made: 'React, TypeScript, Firebase',
    pictures: ['The day at a glance', 'Tasks, from waiting to done', 'The week, planned day by day', 'Courses and how far along they are'],
    phone: 'The day at a glance',
    links: [{ label: 'Try it', href: 'https://studyos.sahanpramuditha.me' }, code('StudyOS')],
  },
  {
    id: 'familytree', tint: '#3ecb8f', name: 'FamilyTree', kind: 'apps', repos: ['FamilyTree'],
    short: 'Works out how two people are related',
    text: 'An interactive family tree for relatives, photos and stories. It hides private details about anyone living.',
    made: 'React, TypeScript, Firebase',
    pictures: ['The front page', 'What the tree can do'],
    phone: 'The front page',
    links: [{ label: 'Try it', href: 'https://familytree.sahan-dev-tech.workers.dev' }, code('FamilyTree')],
  },
  {
    id: 'scenic', tint: '#9a7bff', name: 'Scenic', kind: 'apps', repos: ['Scenic-2.0', 'Scenic'],
    short: 'Remembers what you watch, and helps you pick what is next',
    text: 'A group project for films, series and anime. It keeps your history, learns your taste and helps you decide.',
    made: 'TypeScript',
    pictures: ['The way in', 'A library waiting for its first film'],
    links: [code('Scenic-2.0', 'Plans for version 2'), code('Scenic', 'First version')],
  },
  {
    id: 'pynetscope', tint: '#7ab0ff', name: 'pyNetScope', kind: 'systems', repos: ['pyNetScope'],
    short: 'Shows what the network calls in your app are doing',
    text: 'A Python library that watches web requests and database queries, and points out the slow and strange ones in the terminal.',
    made: 'Python',
    pictures: ['How it fits between an app and its alerts'],
    links: [code('pyNetScope')],
  },
  {
    id: 'syslens', tint: '#f0a93c', name: 'SysLens', kind: 'systems', repos: ['Syslens'],
    short: 'Learns how a computer normally behaves',
    text: 'A Python toolkit that reads processor, memory and disk use, gives the machine a health score and notices when something is off.',
    made: 'Python',
    pictures: ['The dashboard, keeping an eye on a busy computer'],
    links: [code('Syslens')],
  },
];
