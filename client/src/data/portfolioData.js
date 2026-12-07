// All portfolio content lives here. Edit this file, not the components.

export const profile = {
  name: 'Himanshu Kaloni',
  role: 'Full Stack Developer',
  education: 'BCA 3rd Year',
  university: 'Graphic Era Hill University',
  location: 'Khatima, Uttarakhand',
  intro:
    'I build AI-powered modern websites with a strong focus on backend development, scalable APIs and useful digital experiences.',
  resume: { href: '/resume.pdf', fileName: 'Himanshu_Kaloni_Resume.pdf' }
};

export const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { label: 'React.js', icon: 'react' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'HTML5', icon: 'html' },
      { label: 'CSS3', icon: 'css' },
      { label: 'Tailwind', full: 'Tailwind CSS', icon: 'tailwind' }
    ]
  },
  {
    title: 'Backend',
    items: [
      { label: 'Node.js', icon: 'node' },
      { label: 'Express.js', icon: 'express' },
      { label: 'REST APIs', icon: 'api' },
      { label: 'Postman', icon: 'postman' }
    ]
  },
  {
    title: 'Database',
    items: [
      { label: 'MongoDB', icon: 'mongodb' },
      { label: 'MySQL', icon: 'mysql' },
      { label: 'Redis', icon: 'redis' }
    ]
  },
  {
    title: 'Other',
    items: [
      { label: 'Java', icon: 'java' },
      { label: 'DSA', full: 'Data Structures and Algorithms', icon: 'dsa' },
      { label: 'Git', icon: 'git' },
      { label: 'GitHub', icon: 'github' },
      { label: 'Docker', icon: 'docker' }
    ]
  }
];

const GITHUB_PROFILE = 'https://github.com/himanshukaloni';

// Put each repository's real URL in `github`, and a deployed URL in `live`.
// Until then GitHub buttons open your GitHub profile. `showLive: true` keeps a Live Demo button visible;
// it is greyed out until `live` has a real URL, then it opens that URL.
export const projects = [
  {
    name: 'DocuMind_AI',
    stack: 'MERN Stack',
    description: 'Ask questions about your documents. Supports PDF, DOCX and TXT with MongoDB vector search.',
    tags: ['MongoDB', 'Vector Search', 'Express', 'React'],
    github: GITHUB_PROFILE,
    showLive: true,
    live: 'https://documindai-bydt.vercel.app/' 
  },
  {
    name: 'ShopPilot',
    stack: 'MERN Stack',
    description: 'Shopkeeper dashboard for products, sales, inventory, profit and loss.',
    tags: ['React', 'Node.js', 'MongoDB'],
    github: GITHUB_PROFILE,
    showLive: true,
    live: 'https://shoppilot-11ey.vercel.app/'
  },
  {
    name: 'ATS Resume Score & Roadmap',
    stack: 'MERN Stack',
    description: 'Analyses a resume and builds an improvement roadmap.',
    tags: ['React', 'Express', 'MongoDB'],
    github: GITHUB_PROFILE,
    live: ''
  }
];

export const contact = {
  heading: "Let's Connect",
  closing: "Have an idea? Let's build something meaningful.",
  links: [
    { key: 'email', label: 'Email', text: 'himanshukaloni99@gmail.com', href: 'mailto:himanshukaloni99@gmail.com' },
    { key: 'github', label: 'GitHub', text: 'himanshukaloni', href: GITHUB_PROFILE },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      text: 'Himanshu Kaloni',
      href: 'https://www.linkedin.com/in/himanshu-kaloni-137042325/'
    },
    { key: 'portfolio', label: 'Portfolio', text: 'himanshukaloni.vercel.app', href: 'https://himanshukaloni.vercel.app/' }
  ]
};
