/**
 * Verified project catalog with canonical project records.
 *
 * Each project has a single record and may declare multiple categories.
 * Filter navigation is derived from the category list; a project is shown
 * once per active filter that matches one or more of its categories.
 */

export type ProjectStatus =
  | 'Completed'
  | 'In Progress'
  | 'Research in Progress'
  | 'Repository Empty';

export interface ProjectCategory {
  id: string;
  label: string;
  short: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  { id: 'AI_ML', label: 'Artificial Intelligence & Machine Learning', short: 'AI & ML' },
  { id: 'CV_IMAGE', label: 'Computer Vision & Image Processing', short: 'Computer Vision' },
  { id: 'FULLSTACK', label: 'Full-Stack & Web Development', short: 'Full-Stack' },
  { id: 'IOT', label: 'IoT & Embedded Systems', short: 'IoT & Embedded' },
  { id: 'DATA', label: 'Data Science & Analytics', short: 'Data Science' },
  { id: 'SOFTWARE', label: 'Software Engineering', short: 'Software Engineering' },
];

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  year: string;
  location: string;
  categories: string[];
  image: string;
  imageNote?: string;
  video?: string;
  medium: string;
  client: string;
  services: string;
  challenge?: string;
  solution?: string;
  github?: string;
  liveUrl?: string;
  linkedin?: string;
  gallery?: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'globalai-news',
    title: 'GlobalAI News',
    summary:
      'Full-stack MERN news aggregator that uses Google Gemini to produce three-bullet summaries of global headlines.',
    description:
      'A full-stack MERN news aggregator that uses Google Gemini 1.5 Flash to distill global headlines into three-bullet summaries, with NewsAPI ingestion, category filters, search, and MongoDB caching.',
    status: 'Completed',
    year: '2026',
    location: 'GLOBAL // WEB',
    categories: ['AI_ML', 'FULLSTACK'],
    image: '/images/projects/showcase/globalai-home.webp',
    gallery: ['/images/projects/showcase/globalai-technology.webp', '/images/projects/showcase/globalai-cards.webp'],
    medium: 'React / Node.js / Express / MongoDB / Gemini API',
    client: 'Personal / Academic Project',
    services: 'React.js, Vite, Node.js, Express, MongoDB, Google Gemini 1.5 Flash, NewsAPI',
    challenge:
      'Reducing information overload while keeping summaries consistent and avoiding repeated external API calls for the same headlines.',
    solution:
      'Built a Node.js/Express backend that fetches headlines via NewsAPI, generates structured three-bullet digests using Gemini, and caches responses in MongoDB behind a responsive React UI.',
    github: 'https://github.com/SasmithaNimesh/AI-News-App',
  },
  {
    id: 'humanitarian-fund-allocation',
    title: 'Humanitarian Fund Allocation',
    summary:
      'Unsupervised K-Means segmentation for prioritizing a $10M fund allocation across 167 countries for HELP International.',
    description:
      'Unsupervised K-Means segmentation built for HELP International to support prioritizing a $10M fund allocation across 167 countries using nine socio-economic and health indicators.',
    status: 'Completed',
    year: '2026',
    location: 'COLOMBO',
    categories: ['AI_ML', 'DATA'],
    image: '/images/projects/showcase/humanitarian-dashboard.webp',
    gallery: ['/images/projects/showcase/humanitarian-clusters.webp', '/images/projects/showcase/humanitarian-elbow.webp'],
    medium: 'Python / K-Means / Jupyter / Flask',
    client: 'HELP International (Coursework Case)',
    services: 'Python, K-Means Clustering (k=4), Principal Component Analysis, Scikit-Learn, Flask, Seaborn',
    challenge:
      'Comparing countries across nine indicators with different units and scales, and validating that the resulting clusters genuinely reflect urgency.',
    solution:
      'Standardized the indicators, inspected elbow and silhouette diagnostics, visualized the resulting four clusters, and exposed the segmentation instrument through a Flask/HTML dashboard.',
    github: 'https://github.com/SasmithaNimesh/Country-Segmentation-with-K-Means',
    liveUrl: 'https://sasmithanimesh.github.io/Country-Segmentation-with-K-Means/',
  },
  {
    id: 'weather-type-prediction',
    title: 'Weather Type Prediction ML',
    summary:
      'Five-model classification benchmark (SkyCast AI) with 91.8% champion F1 score and an interactive web dashboard.',
    description:
      'End-to-end weather classification benchmark (SkyCast AI) across 13,200 observations, comparing five models with a 91.8% champion F1 score and a Flask decision-support dashboard.',
    status: 'Completed',
    year: '2026',
    location: 'METEOROLOGY // ML',
    categories: ['AI_ML', 'DATA'],
    image: '/images/projects/showcase/weather-dashboard.webp',
    gallery: ['/images/projects/showcase/weather-comparison.webp', '/images/projects/showcase/weather-confusion.webp', '/images/projects/showcase/weather-features.webp'],
    medium: 'Python / Scikit-Learn / Flask',
    client: 'Machine Learning Benchmark',
    services: 'Python, Pandas, Scikit-Learn, EDA, Model Evaluation, Flask Dashboard',
    challenge:
      'Selecting a reliable multi-class classifier from five candidate architectures and communicating model performance with rigorous evaluation metrics.',
    solution:
      'Built a reproducible pipeline for preprocessing, training, evaluation, and feature analysis, then published model comparisons, confusion matrices, ROC curves, and an interactive dashboard.',
    github: 'https://github.com/SasmithaNimesh/Weather-Type-Prediction-ML',
    liveUrl: 'https://sasmithanimesh.github.io/Weather-Type-Prediction-ML/',
  },
  {
    id: 'sri-lanka-food-price-analysis',
    title: 'Sri Lanka Food Price Analysis',
    summary:
      'Data science analysis of monthly Sri Lankan food prices (2007–2026) with regression benchmarking.',
    description:
      'Data science analysis of monthly Sri Lankan food prices (2007–2026) using FAO/WFP data, combining exploratory visual analysis, hypothesis testing, and regression models including Random Forest and Ridge.',
    status: 'Completed',
    year: '2026',
    location: 'SRI LANKA',
    categories: ['DATA'],
    image: '/images/projects/showcase/food-price-trend.webp',
    gallery: ['/images/projects/showcase/food-random-forest.webp', '/images/projects/showcase/food-provinces.webp'],
    medium: 'Python / Jupyter / Pandas / Regression',
    client: 'Economic Data Analysis',
    services: 'Python, Pandas, NumPy, Matplotlib, Seaborn, Linear Regression, Random Forest, Ridge',
    challenge:
      'Working with nearly two decades of commodity price observations and comparing regression models on irregular longitudinal data.',
    solution:
      'Cleaned and analyzed the price dataset, ran distribution and hypothesis checks, and benchmarked regression approaches; the reported best Random Forest result reached MAE 0.67 LKR/kg with R² 0.9993.',
    github: 'https://github.com/SasmithaNimesh/sri-lanka-food-price-analysis',
    liveUrl: 'https://sasmithanimesh.github.io/sri-lanka-food-price-analysis/',
  },
  {
    id: 'sentinel-2-super-resolution',
    title: 'Sentinel-2 Satellite Image Super-Resolution',
    summary:
      'Ongoing experimentation in Sentinel-2 image processing, enhancement, deep-learning super-resolution, and reconstruction evaluation.',
    description:
      'Ongoing experimentation in Sentinel-2 satellite image processing, image enhancement, deep-learning-based super-resolution, and quantitative evaluation of reconstructed imagery.',
    status: 'Research in Progress',
    year: 'In Progress',
    location: 'RESEARCH // IN PROGRESS',
    categories: ['AI_ML', 'CV_IMAGE'],
    image: '/assets/sentiment-to-image-upscaling.png',
    medium: 'Satellite Imagery / Deep Learning / Quantitative Evaluation',
    client: 'Independent Research Direction',
    services: 'Sentinel-2 Imagery, Image Enhancement, Deep-Learning Super-Resolution, Reconstruction Metrics',
    challenge:
      'Evaluating reconstructed satellite imagery with meaningful quantitative measures rather than relying only on visual impression.',
    solution:
      'Research is in progress; no completed publication, benchmark result, or public code repository is claimed at this stage.',
  },
  {
    id: 'agriguard-ai',
    title: 'AgriGuard AI — Smart Farming and Crop Performance Analysis',
    summary:
      'Team NOVA submission for IEEE Innovation Nation Sri Lanka 2026 reaching the Grand Finals Top 5.',
    description:
      'Agricultural AI solution developed with Team NOVA for IEEE Innovation Nation Sri Lanka 2026, reaching the Grand Finals Top 5. Source code is not publicly released.',
    status: 'Completed',
    year: '2026',
    location: 'IEEE INSL 2026',
    categories: ['AI_ML', 'DATA'],
    image: '/assets/agriguard-ai.png',
    medium: 'AI / Agriculture · Team NOVA',
    client: 'IEEE Innovation Nation Sri Lanka 2026',
    services: 'Team Collaboration, Applied AI Prototyping, Competition Pitch',
    challenge:
      'Building and presenting a credible agricultural AI concept under the IEEE Innovation Nation Sri Lanka competition format.',
    solution:
      'Collaborated within Team NOVA to deliver AgriGuard AI through to the Grand Finals Top 5. Source code is not publicly released.',
    linkedin:
      'https://www.linkedin.com/posts/sasmitha-nimesh-rathnayaka_ieeeinsl-finalist-innovation-activity-7537574841407881216-JMUz',
  },
  {
    id: 'palmsense',
    title: 'PalmSense — Palm Biometric Authentication and AI Palm Reading',
    summary:
      'Repository created for palm-related work; planned scope is palm biometric authentication and AI palm reading.',
    description:
      'Repository created for palm-related work, currently empty with no published code. Planned scope is palm biometric authentication and AI palm reading; no biometric authentication capability is claimed and no implementation exists in this repository.',
    status: 'Repository Empty',
    year: '2026',
    location: 'REPOSITORY STATUS',
    categories: ['AI_ML', 'CV_IMAGE'],
    image: '/assets/palmistry_ai_vision.jpg',
    imageNote: 'Conceptual visual preview — PalmSense currently has no files or biometric authentication implementation',
    video: '/assets/palmsense-demo.mp4',
    medium: 'No published implementation',
    client: 'Personal Repository',
    services: 'Repository placeholder',
    github: 'https://github.com/SasmithaNimesh/PalmSense',
  },
  {
    id: 'smart-shopping-buddy',
    title: 'Smart Shopping Buddy',
    summary:
      'ESP32-based smart shopping cart that scans products with RFID, cross-checks items using real-time load-cell weight sensing, and supports Firebase-backed administration and Telegram digital receipts.',
    description:
      'ESP32-based IoT shopping cart that scans products with RFID, cross-checks items using real-time load-cell weight sensing, and supports Firebase-backed administration and Telegram digital receipts.',
    status: 'Completed',
    year: '2025',
    location: 'IOT LAB',
    categories: ['IOT', 'SOFTWARE'],
    image: '/images/projects/showcase/smartshop-catalog.webp',
    gallery: ['/images/projects/showcase/smartshop-control.webp', '/images/projects/showcase/smartshop-architecture.webp'],
    medium: 'ESP32 / C++ / RFID / HX711 / Firebase',
    client: 'Retail Automation Initiative',
    services: 'ESP32, C++ (Arduino), RFID Scanning, HX711 Load Cell, Firebase, Telegram Bot API, HTML Admin Panel',
    challenge:
      'Combining RFID identification with weight verification to reduce scanning errors and checkout discrepancies in a physical cart.',
    solution:
      'Integrated dual-verification firmware on ESP32 with a web admin panel and cloud synchronization, documented with architecture and circuit diagrams.',
    github: 'https://github.com/SasmithaNimesh/Smart-Shop-Buddy-IoT-Smart-Shopping-Cart',
  },
  {
    id: 'agrovision',
    title: 'AgroVision',
    summary:
      'Java OOP farm management application for crop resources, water and fertilizer tracking, irrigation automation, and reporting.',
    description:
      'Java-based farm management application built with Object-Oriented Programming to track crop resources, monitor water and fertilizer levels, automate irrigation processes, and generate reports.',
    status: 'Completed',
    year: '2025',
    location: 'POLONNARUWA',
    categories: ['SOFTWARE', 'IOT'],
    image: '/images/projects/showcase/agrovision-running.webp',
    gallery: ['/images/projects/showcase/agrovision-dashboard.webp'],
    medium: 'Java OOP / Desktop GUI / Irrigation Control',
    client: 'Agritech Innovation Project',
    services: 'Java, Object-Oriented Design, Swing GUI, Crop/Zone/Sensor Modeling, Irrigation Controller, Reporting',
    challenge:
      'Modeling zones, crops, sensors, fertilizer tanks, and irrigation decisions in a maintainable desktop application.',
    solution:
      'Structured the system into dedicated Java classes for climate, zones, sensors, irrigation control, notifications, and report generation, with a desktop UI and project report.',
    github: 'https://github.com/SasmithaNimesh/AgroVision-Farm-Management-System-Java',
    liveUrl: 'https://sasmithanimesh.github.io/AgroVision-Farm-Management-System-Java/',
  },
  {
    id: 'connect-lanka',
    title: 'Connect Lanka',
    summary:
      'AI-assisted Sri Lanka tourism platform with destination, hotel, and transport recommendations, accounts, a directory, and maps.',
    description:
      'AI-assisted Sri Lanka tourism platform offering personalized destination, hotel, and transport recommendations, user accounts, a hotels and guides directory, and interactive maps.',
    status: 'Completed',
    year: '2026',
    location: 'SRI LANKA // WEB',
    categories: ['FULLSTACK', 'AI_ML'],
    image: '/images/projects/showcase/connect-home.webp',
    gallery: ['/images/projects/showcase/connect-gallery.webp', '/images/projects/showcase/connect-travel.webp'],
    medium: 'HTML / Node.js / MongoDB / Prolog Rules',
    client: 'Travel Planning Platform',
    services: 'Node.js, MongoDB, Express, HTML/CSS/JS, Prolog Recommendation Rules, Maps, Authentication',
    challenge:
      'Combining structured travel data with rule-based recommendation logic in an accessible web interface.',
    solution:
      'Built authentication, destination and accommodation listings, Prolog-based AI rules, and map/gallery views backed by a Node.js and MongoDB stack.',
    github: 'https://github.com/SasmithaNimesh/ConnectLanka-Tourism-Website',
    liveUrl: 'https://sasmithanimesh.github.io/ConnectLanka-Tourism-Website/',
  },
  {
    id: 'student-performance-eda',
    title: 'Student Performance EDA',
    summary:
      'R-based exploratory data analysis of student engagement, resource usage, and academic performance.',
    description:
      'Exploratory Data Analysis in R examining student engagement, resource usage, and academic performance through data cleaning, visualizations, descriptive statistics, and hypothesis testing.',
    status: 'Completed',
    year: '2025',
    location: 'ACADEMIC LAB',
    categories: ['DATA'],
    image: '/images/projects/showcase/eda-resources-by-class.webp',
    gallery: ['/images/projects/showcase/eda-class-by-gender.webp', '/images/projects/showcase/eda-scatter.webp'],
    medium: 'R / R Markdown / ggplot2 / Statistics',
    client: 'Academic Data Analysis',
    services: 'R, dplyr, ggplot2, R Markdown, Descriptive Statistics, Hypothesis Testing',
    challenge:
      'Turning a student engagement dataset into interpretable evidence without overstating causal claims.',
    solution:
      'Produced a reproducible R Markdown workflow with cleaning steps, visual exploration, descriptive summaries, and statistical tests in an HTML report.',
    github: 'https://github.com/SasmithaNimesh/EDA-Student-Performance-Analysis-R',
  },
];

export const categoryById = (id: string): ProjectCategory =>
  PROJECT_CATEGORIES.find((c) => c.id === id) ?? PROJECT_CATEGORIES[0];

export const categoryLabel = (id: string): string => categoryById(id).label;
export const categoryShort = (id: string): string => categoryById(id).short;
