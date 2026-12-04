export interface SkillItem {
  id: string;
  name: string;
  category: 'Languages' | 'Web & Data' | 'AI & Tools';
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  summary: string;
  details: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string | null;
  githubPlaceholderLabel: string;
}

export interface AchievementItem {
  id: string;
  category: 'Hackathon' | 'Technical Project' | 'Academic & Learning';
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string | null;
  isPlaceholder: boolean;
  hint: string;
}

export const PORTFOLIO_OWNER = {
  name: 'Bindu Shree Y',
  title: 'Computer Science Engineering | Artificial Intelligence and Machine Learning',
  introduction:
    'Aspiring AI/ML Engineer and technology enthusiast passionate about building innovative solutions.',
  heroImage: '/src/assets/images/hero_ai_architecture_1796405607544.jpg',
  heroImageAlt: 'Layered dark navy and violet geometric neural network architecture visualization',
  aboutParagraphs: [
    'I am a second-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University. My academic and project work focuses on writing clean, reliable software and exploring how machine learning can address practical, real-world problems.',
    'From building intelligent healthcare tools and computer vision classifiers to analyzing satellite imagery for road network resilience, I enjoy turning complex datasets and algorithms into accessible, human-centered applications. I am continually strengthening my foundations in programming, data structures, web development, and applied AI.',
  ],
  education: {
    degree: 'B.Tech in Computer Science Engineering (Artificial Intelligence and Machine Learning)',
    institution: 'REVA University',
    status: 'Currently pursuing second year',
    focusAreas: [
      'Artificial Intelligence & Machine Learning',
      'Data Structures & Problem Solving',
      'Database Systems & SQL',
      'Modern Web Application Development',
    ],
  },
  // Replace the PDF at public/resume/Bindu_Shree_Y_Resume.pdf or update this path anytime.
  resume: {
    filePath: '/resume/Bindu_Shree_Y_Resume.pdf',
    fileName: 'Bindu_Shree_Y_Resume.pdf',
    lastUpdated: '2026',
  },
};

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    summary: 'Core language for machine learning experiments, image processing pipelines, and scripting.',
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Languages',
    summary: 'Foundational systems programming, memory management, and algorithmic problem solving.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web & Data',
    summary: 'Semantic document structure, accessible landmarks, and standards-compliant web markup.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web & Data',
    summary: 'Responsive layouts, Flexbox and Grid systems, typography, and smooth interface styling.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web & Data',
    summary: 'Interactive client-side logic, DOM manipulation, and asynchronous application workflows.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Web & Data',
    summary: 'Component-driven user interfaces, reusable state hooks, and responsive single-page apps.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Web & Data',
    summary: 'Relational schema design, structured queries, joins, and efficient data retrieval.',
  },
  {
    id: 'git-github',
    name: 'Git and GitHub',
    category: 'AI & Tools',
    summary: 'Version control workflows, branching, collaborative repositories, and project history.',
  },
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence and Machine Learning',
    category: 'AI & Tools',
    summary: 'Supervised learning, computer vision, pattern recognition, and applied model evaluation.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vitalis',
    title: 'Vitalis',
    context: 'Healthcare AI · Clinical Support',
    summary:
      'AI-powered healthcare application for medical report analysis and patient care management.',
    details: [
      'Designed to help organize and interpret medical report information with clear, structured summaries.',
      'Integrates patient care management workflows so records and follow-up details remain accessible in one place.',
      'Built with an emphasis on clarity, responsive presentation, and practical healthcare usability.',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'Machine Learning', 'React', 'SQL'],
    image: '/src/assets/images/project_vitalis_health_1796405608072.jpg',
    imageAlt: 'Medical diagnostics monitor displaying cellular analysis and waveform visuals',
    githubUrl: null,
    githubPlaceholderLabel: 'GitHub Repository (Configure in portfolioData.ts)',
  },
  {
    id: 'wildlife-recognition',
    title: 'Wildlife Image Recognition',
    context: 'Computer Vision · Conservation',
    summary: 'Image-based wildlife identification project.',
    details: [
      'Uses computer vision and machine learning techniques to classify and identify wildlife species from images.',
      'Focuses on preprocessing visual data, feature extraction, and reliable multi-class recognition.',
      'Explores how automated image recognition can assist ecological monitoring and conservation documentation.',
    ],
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'Git'],
    image: '/src/assets/images/project_wildlife_vision_1796405608563.jpg',
    imageAlt: 'Leopard photographed in misty forest twilight through a camera viewfinder frame',
    githubUrl: null,
    githubPlaceholderLabel: 'GitHub Repository (Configure in portfolioData.ts)',
  },
  {
    id: 'sign-language',
    title: 'Sign Language Learning and Prediction',
    context: 'Assistive Technology · Gesture Recognition',
    summary: 'A project focused on learning and recognizing sign language.',
    details: [
      'Supports both interactive sign language learning and automated gesture prediction.',
      'Applies visual keypoint recognition and classification concepts to interpret hand signs accurately.',
      'Aims to make sign language practice more approachable and reduce everyday communication barriers.',
    ],
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_sign_language_1796405609001.jpg',
    imageAlt: 'Studio portrait of human hands forming sign language gestures with geometric tracking lines',
    githubUrl: null,
    githubPlaceholderLabel: 'GitHub Repository (Configure in portfolioData.ts)',
  },
  {
    id: 'road-network-resilience',
    title: 'Road Network Resilience Analysis',
    context: 'Bharatiya Antariksh Hackathon 2026 · Geospatial AI',
    summary:
      'Satellite imagery-based road extraction and resilience analysis project for Bharatiya Antariksh Hackathon 2026.',
    details: [
      'Developed for the Bharatiya Antariksh Hackathon 2026 problem space around Earth observation and infrastructure.',
      'Extracts road network topology from satellite imagery to evaluate connectivity and structural resilience.',
      'Demonstrates the intersection of remote sensing data, geospatial analysis, and machine learning.',
    ],
    technologies: ['Python', 'Machine Learning', 'Satellite Imagery Analysis', 'Geospatial Data'],
    image: '/src/assets/images/project_satellite_roads_1796405609001.jpg',
    imageAlt: 'Top-down satellite view of coastal road networks highlighted with extracted vector paths',
    githubUrl: null,
    githubPlaceholderLabel: 'GitHub Repository (Configure in portfolioData.ts)',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'bah-2026',
    category: 'Hackathon',
    title: 'Bharatiya Antariksh Hackathon 2026 Project',
    organization: 'Road Network Resilience Analysis',
    period: '2026',
    description:
      'Built a satellite imagery-based road extraction and network resilience analysis project tailored to the hackathon challenge.',
  },
  {
    id: 'applied-ai-portfolio',
    category: 'Technical Project',
    title: 'Applied AI & Software Project Portfolio',
    organization: 'Independent & Academic Builds',
    period: 'Ongoing',
    description:
      'Designed and developed four core projects spanning healthcare report analysis (Vitalis), wildlife identification, sign language recognition, and geospatial resilience.',
  },
  {
    id: 'reva-coursework',
    category: 'Academic & Learning',
    title: 'B.Tech CSE (AI & ML) Foundation',
    organization: 'REVA University',
    period: 'Second Year',
    description:
      'Building a strong academic foundation in Python, C programming, SQL, web technologies, and artificial intelligence and machine learning fundamentals.',
  },
];

// Update these placeholders with your live profile URLs and phone number when ready.
export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'ybindushree3@gmail.com',
    href: 'mailto:ybindushree3@gmail.com',
    isPlaceholder: false,
    hint: 'Direct email inquiry',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/your-linkedin-handle',
    href: null,
    isPlaceholder: true,
    hint: 'Editable placeholder — add your LinkedIn profile URL in src/data/portfolioData.ts',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/your-github-username',
    href: null,
    isPlaceholder: true,
    hint: 'Editable placeholder — add your GitHub profile URL in src/data/portfolioData.ts',
  },
  {
    id: 'phone',
    label: 'Phone (Optional)',
    value: '+91 XXXXX XXXXX',
    href: null,
    isPlaceholder: true,
    hint: 'Optional editable placeholder — update or remove in src/data/portfolioData.ts',
  },
];
