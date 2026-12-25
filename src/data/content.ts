export const profile = {
  name: 'Param Chawla',
  role: 'Electronics & computer science engineer',
  headline: 'From circuits to shipped software.',
  lede: 'I’m Param Chawla, a full-stack developer and electronics engineer building across web, AI and embedded systems.',
  email: 'paramchawla06@gmail.com',
  phone: '+91 81687 79579',
  phoneHref: 'tel:+918168779579',
  location: 'Bhubaneswar, Odisha, India',
  github: 'https://github.com/ParamChawla',
  githubHandle: 'ParamChawla',
  linkedin: 'https://www.linkedin.com/in/chawla-param',
  instagram: 'https://www.instagram.com/_not.param_/',
  college: 'Kalinga Institute of Industrial Technology, Bhubaneswar',
  degree: 'B.Tech, Electronics & Computer Science Engineering',
  cgpa: '9.01',
};

export const stats = [
  {value: 9.01, decimals: 2, pad: 0, unit: 'CGPA', label: 'B.Tech ECSE, KIIT'},
  {value: 9, decimals: 0, pad: 2, unit: 'projects', label: 'Built and shipped'},
  {value: 3, decimals: 0, pad: 2, unit: 'internships', label: 'Tukatech, HUL and SAIL'},
  {value: 8, decimals: 0, pad: 2, unit: 'certifications', label: 'Earned'},
];

export const tickerSkills = [
  'Python',
  'C++',
  'Java',
  'JavaScript',
  'React',
  'Node.js',
  'Express.js',
  'FastAPI',
  'Flask',
  'MySQL',
  'MongoDB',
  'PHP',
  'Embedded C',
  'Vivado',
  'MATLAB',
  'Power BI',
  'Git',
];

export type ProjectCategory = 'web' | 'ai';

export type HairlineName =
  | 'relay'
  | 'phosphor'
  | 'sieve'
  | 'query'
  | 'plot'
  | 'terminal'
  | 'dish'
  | 'hub'
  | 'keyboard';

export type Project = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  tech: string[];
  category: ProjectCategory;
  status?: string;
  code?: string;
  live?: string;
  figure: HairlineName;
  figureLabel: string;
  layout: 'wide' | 'half' | 'third';
  flip?: boolean;
};

export const projects: Project[] = [
  {
    id: 'job-portal',
    index: '01',
    title: 'Full-Stack Job Portal',
    blurb:
      'Recruiters post roles; applicants search, apply and track every application in real time. Secure JWT auth, Redux Toolkit state and REST APIs behind it.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'JWT', 'Tailwind CSS', 'ShadCN UI'],
    category: 'web',
    status: 'Latest',
    code: 'https://github.com/ParamChawla/job-portal',
    figure: 'relay',
    figureLabel: 'A network of connected tiles lighting up hop by hop',
    layout: 'wide',
  },
  {
    id: 'text-to-human',
    index: '02',
    title: 'Text-to-Human Image Generation',
    blurb:
      'Fine-tuned Stable Diffusion 1.5 with a rank-32 LoRA and CLIP text embeddings, plus ControlNet for pose-conditioned human image synthesis.',
    tech: ['Stable Diffusion 1.5', 'LoRA', 'ControlNet', 'CLIP', 'VAE', 'CNN'],
    category: 'ai',
    status: 'Under construction',
    figure: 'phosphor',
    figureLabel: 'A dot matrix drawing a looping signal, painted by the pointer',
    layout: 'half',
  },
  {
    id: 'cat-dog',
    index: '03',
    title: 'Cat & Dog Classifier',
    blurb:
      'A Flask app that compares six models on one image upload, from logistic regression and SVM to a CNN, and predicts cat or dog live.',
    tech: ['Python', 'Flask', 'CNN', 'SVM', 'Random Forest', 'OpenCV', 'Scikit-learn', 'Keras'],
    category: 'ai',
    code: 'https://github.com/ParamChawla/Cat-Dog-Classification',
    figure: 'sieve',
    figureLabel: 'Three stacked test sieves sorting points into groups',
    layout: 'half',
  },
  {
    id: 'sentiment-api',
    index: '04',
    title: 'Sentiment Prediction API',
    blurb:
      'A FastAPI service that pulls tweets by keyword in real time and labels each one positive, negative or neutral with TextBlob.',
    tech: ['Python', 'FastAPI', 'Tweepy', 'TextBlob', 'Uvicorn'],
    category: 'ai',
    code: 'https://github.com/ParamChawla/Sentiment-Prediction-Using-FastAPI',
    figure: 'query',
    figureLabel: 'A question mark whose hook turns toward the pointer and a ball that rolls after it',
    layout: 'third',
  },
  {
    id: 'stock-predictor',
    index: '05',
    title: 'Stock Price Predictor',
    blurb:
      'A Flask web app that forecasts stock prices from historical data using Linear Regression and LSTM models.',
    tech: ['Python', 'Flask', 'Linear Regression', 'LSTM'],
    category: 'ai',
    code: 'https://github.com/ParamChawla/Stock-Price-Predictor',
    figure: 'plot',
    figureLabel: 'A seven-bar chart with tabs that lift as the pointer passes',
    layout: 'third',
  },
  {
    id: 'ai-chat-agent',
    index: '06',
    title: 'AI Chat Agent',
    blurb:
      'A desktop assistant that answers with the Gemini API and generates images with Stable Diffusion, inside one Tkinter window.',
    tech: ['Python', 'Gemini API', 'Hugging Face', 'Stable Diffusion', 'Tkinter'],
    category: 'ai',
    code: 'https://github.com/ParamChawla/AI-Chat-Image-Generator',
    figure: 'terminal',
    figureLabel: 'A terminal window whose history scrolls with the pointer',
    layout: 'third',
  },
  {
    id: 'jarvis',
    index: '07',
    title: 'J.A.R.V.I.S Voice Assistant',
    blurb:
      'A voice-controlled assistant that runs web search, pulls news and plays music, using speech recognition and natural language processing.',
    tech: ['Python', 'OpenAI SDK', 'Speech Recognition', 'gTTS', 'NewsAPI', 'Pygame'],
    category: 'ai',
    code: 'https://github.com/ParamChawla/JARVIS',
    figure: 'dish',
    figureLabel: 'A parabolic dish on a gimbal that aims toward the pointer',
    layout: 'wide',
    flip: true,
  },
  {
    id: 'sail-erp',
    index: '08',
    title: 'SAIL ERP System',
    blurb:
      'A web ERP platform that joins inventory, sales and finance behind one real-time dashboard, with MySQL queries tuned for faster reports.',
    tech: ['PHP', 'JavaScript', 'MySQL', 'Bootstrap'],
    category: 'web',
    code: 'https://github.com/ParamChawla/sail-erp',
    figure: 'hub',
    figureLabel: 'A central hub with eight tiles that rise as the pointer reaches them',
    layout: 'half',
  },
  {
    id: 'simon-says',
    index: '09',
    title: 'Simon Says Game',
    blurb:
      'The classic memory game rebuilt for the browser, with dynamic feedback and a longer sequence at every level.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
    category: 'web',
    code: 'https://github.com/ParamChawla/Simon-game',
    live: 'https://paramchawla.github.io/Simon-game/',
    figure: 'keyboard',
    figureLabel: 'A keyboard whose keys sink under the pointer and ripple to their neighbours',
    layout: 'third',
  },
];

export const filters: {id: 'all' | ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All work'},
  {id: 'web', label: 'Web'},
  {id: 'ai', label: 'AI & ML'},
];

export const about = {
  heading: 'I work where hardware meets software.',
  paragraphs: [
    'I’m an Electronics and Computer Science Engineering student at Kalinga Institute of Industrial Technology, Bhubaneswar, with a CGPA of 9.01. My work moves between the factory floor and the browser: documenting PLCs and sensor networks at Hindustan Unilever, building ERP modules at SAIL, redesigning the Tukatech website in React, and shipping full-stack and machine-learning projects of my own.',
    'I like problems that cross a boundary: an API that reads sentiment, a stack that explains a chip, a dashboard that pulls scattered records into one view. Alongside coursework I coordinate volunteers for the National Service Scheme at Bali Jatra, one of Asia’s largest open trade fairs.',
    'Right now I’m open to internships and full-time roles where software touches the physical world.',
  ],
  skillGroups: [
    {name: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'PHP', 'Embedded C']},
    {name: 'Web & backend', items: ['React', 'Node.js', 'Express.js', 'REST APIs', 'MySQL', 'MongoDB', 'HTML5/CSS3', 'Git']},
    {name: 'AI & data', items: ['Flask', 'FastAPI', 'Scikit-learn', 'Keras', 'OpenCV', 'MATLAB', 'Power BI']},
    {name: 'Hardware & systems', items: ['Vivado', 'Circuit design', 'Embedded systems', 'PLC configurations', 'IT/OT networks', 'ERP systems']},
  ],
};

export type Experience = {
  index: string;
  org: string;
  role: string;
  period: string;
  points: string[];
  kind: 'Engineering internship' | 'Volunteering';
};

export const experience: Experience[] = [
  {
    index: '01',
    org: 'Tukatech',
    role: 'Full Stack Developer Intern · Gurgaon',
    period: '1 Jul 2026 – 15 Oct 2026',
    kind: 'Engineering internship',
    points: [
      'Redesigned the company website in React, rebuilding its pages as a modular set of reusable, responsive components with a cleaner visual system.',
      'Built full-stack features on a React and AI stack, wiring front-end interfaces to backend APIs and folding AI-assisted workflows into day-to-day development.',
      'Shipped the redesigned site with the in-house team, sharpening layout, navigation and responsiveness across desktop and mobile.',
    ],
  },
  {
    index: '02',
    org: 'Hindustan Unilever Ltd.',
    role: 'Automation Engineer Intern',
    period: 'Jun 2026 – Jul 2026',
    kind: 'Engineering internship',
    points: [
      'Mapped IT/OT infrastructure across 4 production lines, documenting 6+ PLC configurations and 50+ sensor interconnections.',
      'Audited network topology and verified 100+ IP allocations, reducing documentation errors by 40%.',
      'Built Power BI dashboards on Excel asset registers, cutting audit preparation time by 30%.',
    ],
  },
  {
    index: '03',
    org: 'Steel Authority of India Limited (SAIL)',
    role: 'ERP System Development Intern, C&IT',
    period: 'Jun 2025 – Jul 2025',
    kind: 'Engineering internship',
    points: [
      'Developed inventory management modules that improved tracking efficiency by 15%.',
      'Integrated sales and finance modules for seamless data flow between departments.',
      'Optimized database queries to reduce report generation time by 20%.',
    ],
  },
  {
    index: '04',
    org: 'National Service Scheme (NSS)',
    role: 'Event Coordinator',
    period: 'Nov 2023 – Present',
    kind: 'Volunteering',
    points: [
      'Led a team of 15 volunteers for waste management operations at Bali Jatra, one of Asia’s largest open trade fairs.',
      'Coordinated with municipal authorities on waste collection and disposal, and ran recycling initiatives that diverted 30% of waste from landfills.',
      'Received appreciation from the district administration for effective execution.',
    ],
  },
];
