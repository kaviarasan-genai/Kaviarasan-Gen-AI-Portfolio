export type ProjectCategory =
  | 'All'
  | 'Generative AI & Agents'
  | 'Computer Vision & DL'
  | 'Supervised ML'
  | 'NLP & Recommenders';

export type DemoId =
  | 'honey'
  | 'drowsiness'
  | 'fraud'
  | 'lung-cancer'
  | 'attrition'
  | 'spam'
  | 'loan'
  | 'house-price'
  | 'movie-rec'
  | 'country-econ';

export interface ProjectItem {
  id: DemoId;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  algorithm: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  externalDemoUrl?: string;
  externalDemoLabel?: string;
  featured: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Kaviarasan P',
  role: 'Generative AI Engineer',
  headline: 'Building modular AI assistants, computer vision safety systems, and production ML pipelines.',
  subheadline:
    'B.Tech Information Technology graduate (2022–2026) specializing in Python, Generative AI, Deep Learning, and Computer Vision. Focused on turning speech, vision, and tabular models into reliable, modular software.',
  location: 'Pondicherry, India',
  phone: '+91-6379414284',
  email: 'kaviarasan021104@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kavi0211',
  linkedinHandle: 'linkedin.com/in/kavi0211',
  github: 'https://github.com/kaviarasan-genai',
  githubHandle: 'github.com/kaviarasan-genai',
  resumePdfPath: './assets/aistudio/Kavi_Gen_AI__Resume_9c0bba91.pdf',
  resumeFileName: 'Kavi_Gen_AI_Resume.pdf',
  availability: 'Immediate Joiner · Open to Full-Time & Internship Roles',
  languages: ['English', 'Tamil'],
  interestRoles: [
    'Generative AI',
    'Large Language Models (LLMs)',
    'RAG Pipelines',
    'Prompt Engineering & AI Agents',
    'Computer Vision',
    'Deep Learning',
    'Machine Learning Engineer',
  ],
};

export const HIGHLIGHTS = [
  { value: '10', label: 'AI & ML Projects Built' },
  { value: '2', label: 'Flagship Systems' },
  { value: '2026', label: 'B.Tech IT Graduate' },
  { value: 'Immediate', label: 'Full-Time & Internship Ready' },
];

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'honey',
    index: '01',
    title: 'H.O.N.E.Y. — Personal AI Voice Assistant',
    subtitle: 'Python · Generative AI · Speech Recognition · Desktop Automation',
    category: 'Generative AI & Agents',
    algorithm: 'Wake-Word + Speech Recognition + LLM Reasoning + Permission Gate',
    summary:
      'Modular, voice-enabled desktop AI assistant that accepts spoken commands, interprets user intent, generates intelligent LLM responses, and executes permission-checked desktop workflows.',
    highlights: [
      'End-to-end conversational pipeline integrating speech recognition, wake-word detection, text-to-speech, LLM response generation, and command execution.',
      'Independent Python modules for voice processing, AI reasoning, command interpretation, permission control, and desktop automation.',
      'Explicit permission-management layer gating sensitive actions including file operations, application launching, and external integrations.',
      'Automation modules built for file management, application control, Spotify playback, and language translation.',
      'Extensible architecture prepared for RAG-based knowledge retrieval, contextual memory, tool/function calling, and multi-step AI agent workflows.',
    ],
    techStack: [
      'Python',
      'Speech Recognition',
      'Text-to-Speech',
      'Wake Word Detection',
      'Generative AI / LLM APIs',
      'RAG',
      'Modular Python Architecture',
      'Git',
      'VS Code',
    ],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: true,
  },
  {
    id: 'drowsiness',
    index: '02',
    title: 'Driver Drowsiness Detection System',
    subtitle: 'Python · Deep Learning · Computer Vision · CNN',
    category: 'Computer Vision & DL',
    algorithm: 'Convolutional Neural Network + Consecutive-Frame Risk Monitor',
    summary:
      'Real-time driver-safety computer vision system detecting eye closure and yawning from live video frames, using consecutive-frame risk scoring to suppress false alarms and trigger automated safety alerts.',
    highlights: [
      'Trained a TensorFlow/Keras CNN classifier to evaluate eye state (open vs. closed) and detect yawning events.',
      'Processed live camera streams with OpenCV and prepared augmented training datasets via ImageDataGenerator.',
      'Implemented consecutive-frame risk accumulation to filter transient blinks and fire audio warnings only when sustained drowsiness risk escalates.',
      'Added prototype automated parking-trigger logic as an escalated safety fallback response.',
    ],
    techStack: [
      'Python',
      'TensorFlow',
      'Keras',
      'CNN',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'ImageDataGenerator',
    ],
    githubUrl: 'https://github.com/kaviarasan-genai',
    externalDemoUrl: 'https://lnkd.in/p/gj3FJvEj',
    externalDemoLabel: 'LinkedIn Showcase',
    featured: true,
  },
];

export const APPLIED_PROJECTS: ProjectItem[] = [
  {
    id: 'fraud',
    index: '03',
    title: 'Credit Card Fraud Detection',
    subtitle: 'Random Forest · Class-Imbalance Handling',
    category: 'Supervised ML',
    algorithm: 'Random Forest Classifier',
    summary:
      'Fraudulent transaction detection pipeline featuring feature preprocessing, class-imbalance handling, and precision/recall/F1 evaluation across skewed financial records.',
    highlights: [
      'Handled severe class imbalance between legitimate and fraudulent transactions.',
      'Tuned decision thresholds using precision, recall, and F1-score metrics.',
    ],
    techStack: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
  {
    id: 'lung-cancer',
    index: '04',
    title: 'Lung Cancer Prediction',
    subtitle: 'CNN · Medical Image Classification',
    category: 'Computer Vision & DL',
    algorithm: 'Convolutional Neural Network (TensorFlow / Keras)',
    summary:
      'Deep learning image classification pipeline trained on medical lung scan imagery to distinguish normal, benign, and malignant tissue patterns.',
    highlights: [
      'Built multi-layer CNN architecture with image normalization and augmentation.',
      'Evaluated diagnostic class probabilities for clinical screening support.',
    ],
    techStack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'ImageDataGenerator'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
  {
    id: 'attrition',
    index: '05',
    title: 'Employee Attrition Prediction',
    subtitle: 'Decision Tree · HR Analytics',
    category: 'Supervised ML',
    algorithm: 'Decision Tree Classifier',
    summary:
      'Interpretable Decision Tree model identifying workforce turnover risk factors such as overtime, tenure, satisfaction score, and compensation gaps.',
    highlights: [
      'Extracted transparent rule splits for HR retention interventions.',
      'Performed exploratory data analysis and feature encoding on workforce records.',
    ],
    techStack: ['Python', 'Scikit-learn', 'Decision Tree', 'Pandas', 'Seaborn'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
  {
    id: 'spam',
    index: '06',
    title: 'Spam Email Detection',
    subtitle: 'Naive Bayes & SVM · NLP Text Classification',
    category: 'NLP & Recommenders',
    algorithm: 'Multinomial Naive Bayes & Support Vector Machine',
    summary:
      'Binary email text classifier comparing Naive Bayes and SVM decision boundaries over tokenized and vectorized message corpora.',
    highlights: [
      'Implemented text cleaning, tokenization, and TF-IDF feature weighting.',
      'Benchmarked Naive Bayes probabilistic scoring against SVM margin separation.',
    ],
    techStack: ['Python', 'NLP', 'Naive Bayes', 'SVM', 'Scikit-learn'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
  {
    id: 'loan',
    index: '07',
    title: 'Loan Approval Prediction',
    subtitle: 'Logistic Regression · Binary Classification',
    category: 'Supervised ML',
    algorithm: 'Logistic Regression',
    summary:
      'Probabilistic credit risk classifier predicting loan eligibility from applicant income, credit history, loan amount, and debt-to-income ratios.',
    highlights: [
      'Cleaned missing categorical/numerical fields and standardized financial features.',
      'Calibrated sigmoid probability thresholds for transparent approval decisions.',
    ],
    techStack: ['Python', 'Scikit-learn', 'Logistic Regression', 'Pandas', 'EDA'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
  {
    id: 'house-price',
    index: '08',
    title: 'House Price Prediction',
    subtitle: 'Linear Regression · Continuous Estimation',
    category: 'Supervised ML',
    algorithm: 'Linear Regression',
    summary:
      'Multivariate regression estimator predicting residential property valuations from structural dimensions, room counts, age, and location tiers.',
    highlights: [
      'Analyzed feature correlations and residual error distributions with Matplotlib.',
      'Quantified dollar-per-feature contribution weights for transparent pricing.',
    ],
    techStack: ['Python', 'Scikit-learn', 'Linear Regression', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
  {
    id: 'movie-rec',
    index: '09',
    title: 'Movie Recommendation System',
    subtitle: 'KNN · Personalized Recommendations',
    category: 'NLP & Recommenders',
    algorithm: 'K-Nearest Neighbors (KNN)',
    summary:
      'Neighborhood-based recommendation engine retrieving personalized film matches using feature similarity across genres, ratings, and viewer preferences.',
    highlights: [
      'Constructed feature vectors and computed nearest-neighbor distance rankings.',
      'Returned top-K ranked suggestions tailored to seed title selection.',
    ],
    techStack: ['Python', 'Scikit-learn', 'KNN', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
  {
    id: 'country-econ',
    index: '10',
    title: 'Country Economic Analysis',
    subtitle: 'KNN Classifier · Macro Visualization',
    category: 'Supervised ML',
    algorithm: 'KNN Classifier & Visualization Workflow',
    summary:
      'Macroeconomic clustering and classification workflow analyzing GDP, literacy, inflation, and industrial indicators across nations.',
    highlights: [
      'Visualized multi-indicator economic tiers with Seaborn and Matplotlib.',
      'Classified regional economic profiles using K-Nearest Neighbors.',
    ],
    techStack: ['Python', 'KNN', 'Pandas', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/kaviarasan-genai',
    featured: false,
  },
];

export const ALL_PROJECTS: ProjectItem[] = [...FLAGSHIP_PROJECTS, ...APPLIED_PROJECTS];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming & Libraries',
    items: ['Python', 'OOPs', 'SQL', 'Scikit-learn', 'Pandas', 'NumPy', 'TensorFlow / PyTorch', 'PyQT6', 'LangChain'],
  },
  {
    category: 'Generative AI',
    items: ['LLM-based Applications', 'Prompt Engineering', 'Speech Recognition', 'Tokenization', 'NLP', 'Transformers'],
  },
  {
    category: 'Deep Learning',
    items: ['ANN', 'CNN', 'RNN', 'TensorFlow', 'Keras', 'ImageDataGenerator'],
  },
  {
    category: 'Computer Vision',
    items: ['OpenCV', 'Image Classification', 'Video-Frame Processing', 'Real-Time Inference'],
  },
  {
    category: 'Machine Learning',
    items: ['Random Forest', 'Decision Tree', 'Logistic Regression', 'KNN', 'Naive Bayes', 'SVM', 'Linear Regression'],
  },
  {
    category: 'Data & Visualization',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA', 'Data Cleaning'],
  },
  {
    category: 'AI Engineering',
    items: ['Modular Python Architecture', 'API Integration', 'Model Evaluation', 'Hyperparameter Tuning'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab'],
  },
];

export const EDUCATION = {
  degree: 'B.Tech — Information Technology',
  institution: 'RAAK College of Engineering and Technology',
  location: 'Pondicherry, India',
  period: '2022 – 2026',
};

export const CERTIFICATIONS = [
  {
    title: 'Generative AI, Machine Learning & Deep Learning',
    issuer: 'Techpanda',
    year: '2026',
  },
  {
    title: 'Python Programming',
    issuer: 'Techpanda',
    year: '2026',
  },
];
