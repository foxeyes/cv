import fs from 'fs';

export const portrait = fs.readFileSync(new URL('./portrait.txt', import.meta.url), 'utf8');

export const photoUrl = 'https://rnd-pro.com/idn/8376fadc-c650-4b74-ea9e-e4e35d545c00/320';

export const cv = {
  name: 'Alex Matiasevich',
  role: 'Lead Product Engineer',
  summary: 'I bring a strong technical background, a broad perspective, experience across multiple domains, and a deep understanding of how to build workflows with AI. I take on work across the full product lifecycle, from visual and functional design and full-stack implementation of complex systems to shaping product concepts and development strategy.',
  location: 'Buenos Aires, Argentina (GMT-3)',
  remote: 'Open to remote collaboration across time zones.',
  languages: [
    'English (fluent, technical)',
    'Spanish (intermediate)',
    'Russian (native)',
  ],
  skills: [
    'AI Native Engineering',
    'R&D',
    'Team leadership',
    'Modern JavaScript, TypeScript, Node.js',
    'Modern frontend',
    'JAMStack, SSG, SSR, SPA',
    'Web Components',
    'Decentralized system architecture',
    'PostgreSQL, SQLite, MongoDB, Redis',
    'RabbitMQ / Kafka / NATS',
    'Docker Compose / Swarm / Kubernetes',
    'Cloudflare, AWS, Google Cloud',
    'Canvas API, SVG, WebGL',
    'UX/UI Design, Design systems',
    'Design-in-code',
    '2D/3D graphics',
    'Dialog interfaces',
    'DeFi, Web3',
    'Open Source maintenance',
    'DevRel',
  ],
  career: [
    {
      company: 'RND-PRO.com',
      role: 'CTO, Tech Lead',
      years: '2022 - present',
      points: [
        'Led a team of experienced R&D engineers',
        'Designed the architecture for a complex decentralized messaging platform',
        'Created the open-source foundation for internal products and client solutions',
        'Developed AI-assisted engineering workflows and standards',
      ],
    },
    {
      company: 'Uploadcare',
      role: 'Tech Lead',
      years: '2020 - 2022',
      points: [
        'Led the technical direction of File Uploader, one of the key products',
        'Designed a composable library for file-upload workflows',
        'Created a UI framework for widgets and micro-frontends',
      ],
    },
    {
      company: 'ZNAPZ (now Naviam)',
      role: 'Senior Web Developer',
      years: '2018 - 2020',
      points: [
        'Delivered in-house products end-to-end on IBM Maximo',
        'Implemented a GraphQL-like API for IBM Maximo EAM over JSON-RPC',
      ],
    },
    {
      company: 'QUESTIONSTAR',
      role: 'Lead frontend developer / UX engineer',
      years: '2015 - 2018',
      points: [
        'Developed a complex online-survey editor from scratch',
        'Created a graph-based data architecture with granular updates',
      ],
    },
  ],
  openSource: [
    ['Symbiote AGUI', 'Persistent browser interfaces for your AI agent'],
    ['Symbiote.js', 'Frontend library for meta-applications, widgets and micro-frontends'],
    ['JSDA-Kit', 'SSG, SSR and dynamic servers for modern web applications'],
    ['CIT', 'Image collections in your codebase with CDN integration'],
    ['IMS', 'Web components for immersive, interactive media'],
  ],
};

export const nav = ['CV', 'Publications', 'Social'];
export const languages = ['EN', 'ES', 'RU'];
