export const links = {
  github: 'https://github.com/Wakil-Ahmed-Anam',
  linkedin: 'https://www.linkedin.com/in/wakil-ahmed-anam-46ab1b285',
  facebook: 'https://facebook.com/wakilahmedanam',
  email: 'mailto:wakilahmedanam@gmail.com',
  phone: 'tel:+8801619588064',
  maps: 'https://www.google.com/maps/place/Mirpur-12,+Dhaka,+Bangladesh',
  repos: 'https://github.com/Wakil-Ahmed-Anam?tab=repositories',
  avatar: 'https://avatars.githubusercontent.com/u/158803475?v=4',
  formEndpoint: '',
}

export const nav = [
  { id: 'home', label: 'Home', icon: 'solar:home-2-linear' },
  { id: 'about', label: 'About', icon: 'solar:user-circle-linear' },
  { id: 'focus', label: 'Focus', icon: 'solar:moon-stars-linear' },
  { id: 'skills', label: 'Skills', icon: 'solar:widget-5-linear' },
  { id: 'projects', label: 'Projects', icon: 'solar:code-linear' },
  { id: 'channel', label: 'Profiles', icon: 'solar:diploma-linear' },
  { id: 'social', label: 'Connect', icon: 'solar:users-group-rounded-linear' },
  { id: 'contact', label: 'Contact', icon: 'solar:letter-linear' },
]

export const roles = [
  'Web Developer',
  'Software Developer',
  'Full-Stack Builder',
  'Network Engineer',
]

// iOS system colours for the small app-icon tiles
export const ios = {
  blue: '#0a84ff',
  green: '#30d158',
  orange: '#ff9f0a',
  pink: '#ff375f',
  purple: '#bf5af2',
  teal: '#40c8e0',
  red: '#ff453a',
  indigo: '#5e5ce6',
}

export const hobbies = [
  { icon: 'solar:code-linear', label: 'Coding', color: ios.blue },
  { icon: 'solar:wi-fi-router-linear', label: 'Networking', color: ios.teal },
  { icon: 'solar:cpu-bolt-linear', label: 'IoT & Tech', color: ios.purple },
  { icon: 'solar:gamepad-linear', label: 'Gaming', color: ios.green },
  { icon: 'solar:book-2-linear', label: 'Learning', color: ios.orange },
]

// Focus areas, shown like iOS Focus / Settings rows (Web & Software prioritized, Networking included)
export const focus = [
  { icon: 'solar:global-linear', label: 'Full-stack web development', color: ios.blue },
  { icon: 'solar:laptop-linear', label: 'Desktop & software engineering', color: ios.indigo },
  { icon: 'solar:cart-large-2-linear', label: 'Dynamic e-commerce platforms', color: ios.orange },
  { icon: 'solar:plug-circle-linear', label: 'REST APIs & backend systems', color: ios.teal },
  { icon: 'solar:wi-fi-router-linear', label: 'Routing, switching & MikroTik (MTCNA/MTCRE)', color: ios.green },
  { icon: 'solar:shield-check-linear', label: 'Network security, VLANs & firewalls', color: ios.red },
  { icon: 'solar:cpu-bolt-linear', label: 'IoT & ESP32 hardware prototypes', color: ios.purple },
  { icon: 'solar:server-linear', label: 'System diagnostics, Windows & Linux', color: ios.pink },
]

// Skill meters
export const levels = [
  { name: 'Frontend Web (React / JS / HTML / CSS)', group: 'Web Dev', value: 90, color: ios.blue },
  { name: 'Backend & APIs (Node.js / PHP / DB)', group: 'Web Dev', value: 82, color: ios.blue },
  { name: 'Software Dev (C# / .NET / Java / Python)', group: 'Software', value: 86, color: ios.indigo },
  { name: 'Networking (TCP/IP / MikroTik / Cisco)', group: 'Network', value: 88, color: ios.green },
  { name: 'Hardware, OS & Fault Isolation', group: 'Systems', value: 92, color: ios.orange },
  { name: 'Cloud & Deployment (Git / Vercel / Netlify)', group: 'DevOps', value: 80, color: ios.teal },
]

export const reminders = [
  'Built CloudPlayX (C#/.NET 10), Dynamic E-Commerce & NetBlocker',
  'MikroTik Certified: MTCNA & MTCRE + Cisco Networking Academy',
  '1.5+ yrs Technical Support & LAN/ISP setup at Techsolve',
  'Diploma in CST — Barishal Polytechnic Institute (BTEB)',
]

// Skill folders: tap to open. `apps` are shown as app icons, `notes` as short captions.
export const skills = [
  {
    title: 'Web Dev',
    apps: [
      { name: 'React', icon: 'logos:react' },
      { name: 'JavaScript', icon: 'logos:javascript' },
      { name: 'TypeScript', icon: 'logos:typescript-icon' },
      { name: 'Node.js', icon: 'logos:nodejs-icon' },
      { name: 'HTML5', icon: 'logos:html-5' },
      { name: 'CSS3', icon: 'logos:css-3' },
      { name: 'Tailwind', icon: 'logos:tailwindcss-icon' },
      { name: 'PHP', icon: 'logos:php' },
      { name: 'Databases', icon: 'solar:database-linear' },
    ],
    notes: [
      ['Frontend', 'React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS'],
      ['Backend & Deploy', 'Node.js, Express, PHP, Django, Vercel, Netlify, Firebase'],
      ['Web Apps', 'Responsive UI, dynamic e-commerce, REST API integration'],
    ],
  },
  {
    title: 'Software',
    apps: [
      { name: 'C# / .NET', icon: 'logos:c-sharp' },
      { name: 'Java', icon: 'logos:java' },
      { name: 'Python', icon: 'logos:python' },
      { name: 'Android', icon: 'logos:android-icon' },
      { name: 'Kotlin', icon: 'logos:kotlin-icon' },
      { name: 'Linux', icon: 'logos:linux-tux' },
      { name: 'APIs', icon: 'solar:plug-circle-linear' },
      { name: 'Systems', icon: 'solar:laptop-linear' },
    ],
    notes: [
      ['Desktop & Systems', 'C# (.NET), Windows virtual drives, C++, Bash scripting'],
      ['Mobile & Java', 'Java, Kotlin, Android firewall & network utility apps'],
      ['Automation', 'Python scripting, CLI tooling, and system integration'],
    ],
  },
  {
    title: 'Networking',
    apps: [
      { name: 'Routing', icon: 'solar:wi-fi-router-linear' },
      { name: 'TCP/IP', icon: 'solar:global-linear' },
      { name: 'Security', icon: 'solar:shield-check-linear' },
      { name: 'Servers', icon: 'solar:server-linear' },
      { name: 'Hardware', icon: 'solar:cpu-bolt-linear' },
      { name: 'Linux OS', icon: 'logos:linux-tux' },
    ],
    notes: [
      ['MikroTik & Cisco', 'MTCNA & MTCRE certified; Winbox, SOHO & intro Cisco IOS'],
      ['IP & Switching', 'IPv4, CIDR, VLSM subnetting, VLAN tagging, UTP/RJ45 cabling'],
      ['Support & CCTV', 'PC diagnostics, Windows 7/10/11 deployment, IP camera setup'],
    ],
  },
  {
    title: 'Credentials',
    apps: [
      { name: 'MTCNA', icon: 'solar:diploma-linear' },
      { name: 'MTCRE', icon: 'solar:diploma-linear' },
      { name: 'Cisco', icon: 'solar:shield-check-linear' },
      { name: 'Techsolve', icon: 'solar:case-minimalistic-linear' },
      { name: 'Tech Elevate', icon: 'solar:wi-fi-router-linear' },
      { name: 'BTEB CST', icon: 'solar:book-2-linear' },
    ],
    notes: [
      ['Certifications', 'MTCNA, MTCRE, Cisco Networking & Cybersecurity, Level 3 IT'],
      ['Experience', 'Technical Support Assistant @ Techsolve (1.5 yrs); Trainee @ Tech Elevate'],
      ['Education & Lang', 'Diploma in CST (Barishal Polytechnic); Bangla, English, Hindi'],
    ],
  },
]

const gh = (name) => `https://github.com/Wakil-Ahmed-Anam/${name}`

// Projects from https://github.com/Wakil-Ahmed-Anam + Academic/Networking highlights from CV
export const projects = [
  {
    name: 'CloudPlayX',
    repo: 'CloudPlayX',
    description: 'Cloud-streamed virtual game drive & cache engine for Windows built with C#/.NET 10, WinFsp, and Go.',
    language: 'C#',
    logo: 'logos:c-sharp',
    color: '#239120',
    topics: ['csharp', 'dotnet', 'virtual-drive'],
    stars: 0,
    forks: 0,
    url: gh('CloudPlayX'),
  },
  {
    name: 'Dynamic E-Commerce',
    repo: 'Dynamic-E-Commerce',
    description: 'Full-stack dynamic e-commerce web application with product catalog, cart, and modern storefront UI.',
    language: 'Web',
    logo: 'logos:javascript',
    color: '#f1e05a',
    topics: ['ecommerce', 'fullstack', 'web'],
    stars: 0,
    forks: 0,
    url: gh('Dynamic-E-Commerce'),
  },
  {
    name: 'Techsolve Web Platform',
    repo: 'techsolve',
    description: 'Responsive web presence for IT hardware diagnostics, networking support, and technical services.',
    language: 'JavaScript',
    logo: 'logos:html-5',
    color: '#e34c26',
    topics: ['html5', 'css3', 'javascript'],
    stars: 0,
    forks: 0,
    url: gh('techsolve'),
  },
  {
    name: 'NetBlocker',
    repo: 'NetBlocker',
    description: 'Android network firewall and per-app internet access controller written in Java.',
    language: 'Java',
    logo: 'logos:java',
    color: '#ed8b00',
    topics: ['java', 'android', 'firewall'],
    stars: 0,
    forks: 0,
    url: gh('NetBlocker'),
  },
  {
    name: 'Wi-Fi Deauther ESP32',
    repo: 'Wi-Fi-Deauther-ESP32',
    description: 'ESP32 wireless security testing & Wi-Fi frame analysis utility for network auditing.',
    language: 'Embedded',
    logo: 'solar:wi-fi-router-linear',
    color: '#40c8e0',
    topics: ['esp32', 'wifi', 'security'],
    stars: 0,
    forks: 0,
    url: gh('Wi-Fi-Deauther-ESP32'),
  },
  {
    name: 'LAN & VLAN Topology',
    repo: 'Academic Network Project',
    description: 'Small-office network topology simulated in Cisco Packet Tracer with DHCP and inter-VLAN routing.',
    language: 'Networking',
    logo: 'solar:server-linear',
    color: '#30d158',
    topics: ['cisco', 'vlan', 'dhcp'],
    stars: 0,
    forks: 0,
    url: links.github,
  },
  {
    name: 'IoT Weather & Smart Bin',
    repo: 'Academic IoT Prototypes',
    description: 'Sensor-based real-time temperature/humidity monitor and automated smart waste bin prototype.',
    language: 'IoT',
    logo: 'solar:cpu-bolt-linear',
    color: '#bf5af2',
    topics: ['iot', 'sensors', 'automation'],
    stars: 0,
    forks: 0,
    url: links.github,
  },
]

export const moreProjects = {
  count: 7,
  line: 'Open-source repositories, web apps & networking tools on GitHub.',
}

export const social = [
  { name: 'GitHub', icon: 'simple-icons:github', text: '@Wakil-Ahmed-Anam · 7+ repos', url: links.github, bg: '#24292f' },
  { name: 'LinkedIn', icon: 'simple-icons:linkedin', text: 'Wakil Ahmed Anam · CST & Networking', url: links.linkedin, bg: '#0a66c2' },
  { name: 'Email', icon: 'solar:letter-linear', text: 'wakilahmedanam@gmail.com', url: links.email, bg: ios.blue },
  { name: 'Phone', icon: 'solar:phone-linear', text: '+880 1619588064', url: links.phone, bg: ios.green },
  { name: 'Facebook', icon: 'simple-icons:facebook', text: 'facebook.com/wakilahmedanam', url: links.facebook, bg: '#1877f2' },
]

export const connect = [
  { label: 'Email Me', icon: 'solar:letter-linear', url: links.email },
  { label: 'GitHub', icon: 'simple-icons:github', url: links.github },
  { label: 'LinkedIn', icon: 'simple-icons:linkedin', url: links.linkedin },
  { label: 'Call', icon: 'solar:phone-linear', url: links.phone },
]
