/**
 * Single source of truth for the site's content.
 * Edit this file to update the homepage — no HTML changes needed.
 * Project case studies live in src/content/projects/*.md
 */

export const profile = {
  name: 'Auishik Pyne',
  firstName: 'Auishik',
  role: 'ML & AI Agent Engineer',
  location: 'Bothell, WA',
  email: 'auishikpyne@gmail.com',
  resume: '/assets/doc/Auishik_Pyne_resume.pdf',
  siteTitle: 'Auishik Pyne — Machine Learning & AI Agent Engineer',
  description:
    'Machine learning and AI agent engineer. Trained the Bengali TTS models behind read.bangla.gov.bd, evaluated multimodal Meta AI at Meta, and builds grounded, human-in-the-loop AI agents. MS CS (ML) at Georgia Tech.',
  headline: ['I build AI agents', 'that are', 'genuinely', 'useful.'],
  intro:
    'a machine learning and AI agent engineer near Seattle. I trained the Bengali text-to-speech models behind a public product, evaluated multimodal Meta AI for Ray-Ban Meta glasses, and now build agentic systems that hold up outside a demo, while studying ML at Georgia Tech.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/auishikpyne', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/auishikpyne/', icon: 'linkedin' },
    { label: 'IEEE Xplore', href: 'https://ieeexplore.ieee.org/document/9807990', icon: 'paper' },
  ],
} as const;

export const stats = [
  { value: 95, suffix: '%+', label: 'accuracy evaluating Meta AI responses' },
  { value: 3, suffix: '×', label: 'TTS inference speedup shipped at REVE' },
  { value: 2, suffix: '', label: 'live public speech products on bangla.gov.bd' },
  { value: 7, suffix: '', label: 'AI agents & apps built outside work' },
];

export const about = {
  lead: 'I care about the gap between an impressive demo and a system people can actually trust.',
  paragraphs: [
    'I started in signal processing and speech. At REVE Systems I spent two and a half years training and shipping speech models: text-to-speech, ASR, speaker diarization and biometric verification. They went out to real users on web and Android, which taught me that latency, data quality and monitoring matter as much as the model.',
    'Then I worked on the other side of the loop. At Meta I evaluated multimodal and voice Meta AI responses for Ray-Ban Meta glasses and found where reasoning broke down. That shapes how I build: every agent I make is designed around evaluation, grounding and human control.',
    'Now I build autonomous agents. They include a legal copilot that may only cite the statutes it retrieved, a local-first second brain, and RAG tools grounded in a company’s own documents. Alongside all of this I’m doing an MS in Computer Science, specializing in machine learning, at Georgia Tech.',
  ],
  facts: [
    { k: 'Based in', v: 'Bothell, WA (Seattle area)' },
    { k: 'Focus', v: 'ML engineering · AI agents · RAG · Speech' },
    { k: 'Studying', v: 'MS CS (ML), Georgia Tech' },
    { k: 'Languages', v: 'English · Bengali' },
  ],
};

export const now = [
  {
    label: 'Building',
    title: 'Tidy Matter',
    text: 'An AI case platform for immigration law firms: AI prepares the case, code makes the exact decisions, and the lawyer approves every step. Watch the 4-minute demo.',
    href: '/projects/tidy-matter',
  },
  {
    label: 'Looking for',
    title: 'ML & AI agent roles',
    text: 'Open to machine learning engineer and AI agent engineer roles: training and shipping models, and building agents with evaluation built in.',
    href: '#contact',
  },
  {
    label: 'Studying',
    title: 'MS CS @ Georgia Tech',
    text: 'Specializing in machine learning, with a focus on deep learning, reinforcement learning and agent systems.',
  },
];

export type Job = {
  role: string;
  company: string;
  via?: string;
  location: string;
  start: string;
  end: string;
  summary?: string;
  points: string[];
  tags: string[];
  /** Live products from this role */
  products?: { label: string; href: string }[];
};

export const experience: Job[] = [
  {
    role: 'Data Quality Analyst — AI/ML Evaluation',
    company: 'Meta',
    location: 'Redmond, WA',
    start: 'Dec 2025',
    end: 'Aug 2026',
    summary: 'Quality evaluation for multimodal and voice Meta AI on Ray-Ban Meta glasses (Reality Labs).',
    points: [
      'Evaluated 300+ multimodal and voice Meta AI responses a week for Ray-Ban Meta AI Glasses, holding 95%+ accuracy against internal annotation guidelines.',
      'Audited Bengali ↔ English conversational translations for AI training pipelines, holding 96%+ contextual accuracy and linguistic fidelity.',
      'Ran precision/recall analysis across 5 annotation workflows to isolate false positives and negatives, raising quality benchmarks to 90%+.',
      'Selected as a subject-matter expert; guided 12+ analysts through DQA certification.',
    ],
    tags: ['LLM Evaluation', 'Multimodal AI', 'Precision / Recall', 'Translation QA'],
  },
  {
    role: 'Machine Learning Engineer',
    company: 'REVE Systems',
    location: 'Dhaka, Bangladesh',
    start: 'Apr 2022',
    end: 'Nov 2024',
    summary: 'Production Bengali speech ML, live in two public products on bangla.gov.bd and shipped to web and Android.',
    products: [
      { label: 'Text-to-Speech · read.bangla.gov.bd', href: 'https://read.bangla.gov.bd/' },
      { label: 'Speech-to-Text · voice.bangla.gov.bd', href: 'https://voice.bangla.gov.bd/' },
    ],
    points: [
      'Wrote the training scripts, trained the Bengali TTS models behind read.bangla.gov.bd for multiple voices and built their inference.',
      'Supported the speech-to-text product (voice.bangla.gov.bd) with audio DSP, data cleaning, manipulation and augmentation of training data.',
      'Built a multi-speaker TTS engine (FastSpeech 2 / VITS → ONNX) shipped as a Flask + Docker service to web and Android, with a 3× inference speedup from async batching and caching.',
      'Trained and deployed speech-based gender and age prediction (93% / 74% accuracy), including data-drift monitoring and full ML lifecycle management.',
      'Architected a tri-layer biometric authentication system (speaker, face, fingerprint), tuned with ROC/AUC-driven precision/recall optimization.',
      'Engineered speaker diarization (80%+ multi-party accuracy, TitaNet-L) and VAD (2× accuracy gain), and made audio processing 5× faster with multiprocessing.',
      'Curated multilingual speech datasets with deliberate speaker diversity and augmentation, improving model accuracy by 30%+ (benchmarked with CER/WER and A/B tests).',
    ],
    tags: ['PyTorch', 'NeMo', 'ONNX', 'TorchServe', 'Redis', 'Docker', 'Flask', 'Azure / GCP Speech'],
  },
];

export const otherRoles = [
  {
    role: 'QA Specialist',
    company: 'PROSRVC LLC',
    location: 'Bothell, WA',
    period: 'Mar 2025 – Nov 2025',
    note: 'Functional testing on 100+ devices a day; error-pattern analysis raised diagnostic accuracy to 96%+.',
  },
  {
    role: 'Sales Associate',
    company: 'The TJX Companies, Inc.',
    location: 'Olympia, WA',
    period: 'Dec 2024 – Feb 2025',
    note: 'Customer service and register operations; consistently met monthly credit-card promotion goals.',
  },
  {
    role: 'Software Development Engineer Intern',
    company: "SELISE Rockin' Software",
    location: 'Dhaka, Bangladesh',
    period: 'May 2019 – Jun 2019',
    note: 'Built a full-stack quiz platform with timed assessments and an admin analytics dashboard.',
  },
];

export const skills = [
  {
    group: 'AI & ML',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Fine-tuning', 'Prompt engineering', 'MLflow', 'DVC', 'TorchServe', 'ONNX'],
  },
  {
    group: 'Agents & LLMs',
    items: ['Tool use / function calling', 'ReAct loops', 'Memory systems', 'Multi-agent orchestration', 'Claude API', 'Ollama', 'n8n', 'LangChain / LlamaIndex'],
  },
  {
    group: 'Retrieval',
    items: ['RAG', 'ChromaDB', 'FAISS', 'Embeddings', 'Chunking strategies', 'Grounded citation'],
  },
  {
    group: 'Speech & Audio',
    items: ['TTS (FastSpeech 2, VITS)', 'ASR (NeMo)', 'Speaker diarization', 'VAD', 'DSP', 'CER / WER evaluation'],
  },
  {
    group: 'Backend & Cloud',
    items: ['Python', 'FastAPI', 'Flask', 'WebSockets', 'Redis', 'PostgreSQL', 'Docker', 'AWS', 'GCP', 'Oracle Cloud', 'Linux'],
  },
  {
    group: 'Data & Frontend',
    items: ['SQL', 'Pandas', 'Streamlit', 'Plotly', 'Power BI', 'Tableau', 'Next.js / React', 'JavaScript'],
  },
];

export const marquee = [
  'PyTorch', 'Claude', 'FastAPI', 'ChromaDB', 'RAG', 'ONNX', 'NeMo', 'Docker', 'Next.js', 'FAISS',
  'Ollama', 'n8n', 'Redis', 'PostgreSQL', 'TorchServe', 'LangChain', 'Streamlit', 'AWS', 'GCP',
];

export const education = [
  {
    degree: 'M.S. Computer Science',
    school: 'Georgia Institute of Technology',
    detail: 'Specialization: Machine Learning',
    period: 'Fall 2025 – Expected Aug 2027',
    current: true,
  },
  {
    degree: 'B.Sc. Electrical & Computer Engineering',
    school: 'Rajshahi University of Engineering & Technology (RUET)',
    detail: 'Programming, data structures & algorithms, DSP, neural networks, computer vision',
    period: '2016 – 2021',
    current: false,
  },
];

export const publications = [
  {
    title: 'Performance Comparison of Multiple Supervised Machine Learning Algorithms for COVID-19 Mortality Prediction',
    authors: 'A. Pyne, S. Anower',
    venue: 'IEEE ICAECT 2022 · Bhilai, India',
    summary:
      'Compared supervised models (including logistic regression and k-NN) on the Johns Hopkins University dataset; reached 95% accuracy and an 89% F1-score.',
    href: 'https://ieeexplore.ieee.org/document/9807990',
  },
];

export const beyond = [
  {
    title: 'Music',
    text: 'Vocalist in traditional Bengali music — Rabindra Sangeet, Nazrul Sangeet and patriotic songs. Harmonium and guitar.',
  },
  {
    title: 'Sport',
    text: 'I play cricket regularly and compete actively in ARCL cricket tournaments. I’ve played since childhood for school teams and local clubs, and I’m also an award-winning badminton player.',
  },
  {
    title: 'Community',
    text: 'Regular blood donor and volunteer at blood-donation drives with local health services.',
  },
];
