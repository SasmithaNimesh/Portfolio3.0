/**
 * Presentation data for the Projects showcase, keyed by the ids in projects.ts.
 *
 * HOW THE PERCENTAGES WERE MEASURED (December 2026, from each public repository)
 * They describe how much of a project uses a technology. They are not a skill rating.
 * - languages: share of hand-written, non-blank code lines. Inline <style> and
 *   <script> blocks count as CSS and JavaScript. Generated data files, lockfiles
 *   and dependencies are left out.
 * - tools: share of those lines that sit in files (or notebook cells) using the
 *   tool. Tools overlap, so these do not add up to 100. Leave `share` out when a
 *   project has too few files for the figure to mean anything.
 * Update the numbers when a repository changes.
 */

export interface Tech {
  name: string;
  share?: number;
}

export interface ShowcaseEntry {
  /** Short name for the navigation list. */
  name: string;
  /** One short line under the name in the list. */
  hint: string;
  tagline: string;
  features: string[];
  languages: Tech[];
  tools: Tech[];
  /** Shown instead of the bars when there is no public code to measure. */
  stackNote?: string;
  /** Captions for [image, ...gallery], in order. */
  captions?: string[];
  docs?: string;
}

/**
 * Navigation order: the six featured projects first, then the rest.
 * Reorder this list to reorder the section.
 */
export const SHOWCASE_ORDER: string[] = [
  'globalai-news',
  'smart-shopping-buddy',
  'connect-lanka',
  'sentinel-2-super-resolution',
  'agriguard-ai',
  'palmsense',
  'humanitarian-fund-allocation',
  'weather-type-prediction',
  'sri-lanka-food-price-analysis',
  'agrovision',
  'student-performance-eda',
];

const GH = 'https://github.com/SasmithaNimesh';

export const SHOWCASE: Record<string, ShowcaseEntry> = {
  'globalai-news': {
    name: 'GlobalAI News',
    hint: 'AI news summaries',
    tagline: 'World headlines, distilled to three bullets.',
    features: [
      'Gemini three-bullet summaries',
      'Category filters and search',
      'MongoDB cache for repeat headlines',
    ],
    languages: [
      { name: 'JavaScript', share: 73 },
      { name: 'CSS', share: 23 },
      { name: 'HTML', share: 4 },
    ],
    tools: [
      { name: 'React', share: 49 },
      { name: 'MongoDB', share: 21 },
      { name: 'Express', share: 19 },
      { name: 'Gemini API', share: 13 },
      { name: 'NewsAPI', share: 13 },
    ],
    captions: ['Home feed', 'Technology category', 'Summary cards'],
  },
  'smart-shopping-buddy': {
    name: 'Smart Shop Buddy',
    hint: 'IoT shopping cart',
    tagline: 'A cart that checks what you put in it.',
    features: [
      'RFID scanning with load-cell check',
      'Web admin and cart control panel',
      'Telegram digital receipts',
    ],
    languages: [
      { name: 'C++', share: 51 },
      { name: 'CSS', share: 23 },
      { name: 'JavaScript', share: 18 },
      { name: 'HTML', share: 9 },
    ],
    tools: [
      { name: 'ESP32' },
      { name: 'MFRC522 RFID' },
      { name: 'HX711 load cell' },
      { name: 'Firebase' },
      { name: 'Telegram Bot API' },
    ],
    captions: ['Admin: RFID catalog', 'Cart control panel', 'System architecture'],
    docs: `${GH}/Smart-Shop-Buddy-IoT-Smart-Shopping-Cart/blob/HEAD/Docs/proposal.pdf`,
  },
  'connect-lanka': {
    name: 'Connect Lanka',
    hint: 'Sri Lanka tourism platform',
    tagline: 'Plan a Sri Lankan journey in one place.',
    features: [
      'Prolog rule-based recommendations',
      'Hotels, transport and guides directory',
      'Accounts, gallery and maps',
    ],
    languages: [
      { name: 'CSS', share: 44 },
      { name: 'JavaScript', share: 31 },
      { name: 'HTML', share: 23 },
      { name: 'Prolog', share: 2 },
    ],
    tools: [
      { name: 'Google Maps', share: 16 },
      { name: 'Node.js / Express', share: 6 },
      { name: 'MongoDB', share: 6 },
      { name: 'SWI-Prolog rules', share: 6 },
    ],
    captions: ['Home page', 'Gallery', 'Travel services'],
  },
  'sentinel-2-super-resolution': {
    name: 'Sentinel-2 Super-Resolution',
    hint: 'Satellite imagery research',
    tagline: 'Sharper satellite imagery, measured rather than eyeballed.',
    features: [
      'Image processing and enhancement',
      'Deep-learning super-resolution experiments',
      'Quantitative reconstruction metrics',
    ],
    languages: [],
    tools: [],
    stackNote: 'No public repository yet, so there is no code to measure.',
  },
  'agriguard-ai': {
    name: 'AgriGuard AI',
    hint: 'IEEE competition entry',
    tagline: 'Team NOVA’s farming solution, a Grand Finals Top 5 entry.',
    features: [
      'Smart farming and crop performance analysis',
      'Built by Team NOVA',
      'IEEE Innovation Nation Sri Lanka 2026',
    ],
    languages: [],
    tools: [],
    stackNote: 'The competition source code is private, so usage is not measured.',
  },
  palmsense: {
    name: 'PalmSense',
    hint: 'Palm biometrics, planned',
    tagline: 'Palm biometrics and AI palm reading, in planning.',
    features: ['Planned: palm biometric authentication', 'Planned: AI palm reading'],
    languages: [],
    tools: [],
    stackNote: 'The repository has no code yet. The stack will appear once it does.',
  },
  'humanitarian-fund-allocation': {
    name: 'Humanitarian Fund Allocation',
    hint: 'Country clustering',
    tagline: 'Finding where $10M of aid is needed most.',
    features: [
      'K-Means over 9 indicators, 167 countries',
      'Elbow and silhouette diagnostics',
      'Predictor dashboard and world map',
    ],
    languages: [
      { name: 'CSS', share: 44 },
      { name: 'HTML', share: 20 },
      { name: 'Python', share: 19 },
      { name: 'JavaScript', share: 17 },
    ],
    tools: [
      { name: 'Leaflet', share: 23 },
      { name: 'pandas', share: 15 },
      { name: 'scikit-learn', share: 9 },
      { name: 'Matplotlib / Seaborn', share: 9 },
      { name: 'Flask', share: 2 },
    ],
    captions: ['Predictor dashboard', 'Country clusters (k = 4)', 'Choosing k'],
  },
  'weather-type-prediction': {
    name: 'Weather Type Prediction',
    hint: 'ML model benchmark',
    tagline: 'Five classifiers, one clear champion.',
    features: [
      '13,200 observations, five models',
      '91.8% champion F1 score',
      'Flask decision-support dashboard',
    ],
    languages: [
      { name: 'Python', share: 34 },
      { name: 'CSS', share: 33 },
      { name: 'HTML', share: 24 },
      { name: 'JavaScript', share: 9 },
    ],
    tools: [
      { name: 'pandas', share: 30 },
      { name: 'NumPy', share: 29 },
      { name: 'scikit-learn', share: 16 },
      { name: 'Matplotlib / Seaborn', share: 12 },
      { name: 'Flask', share: 1 },
    ],
    captions: ['SkyCast AI dashboard', 'Model comparison', 'Confusion matrix', 'Feature importance'],
  },
  'sri-lanka-food-price-analysis': {
    name: 'Food Price Analysis',
    hint: 'Sri Lanka, 2007–2026',
    tagline: 'Two decades of Sri Lankan food prices.',
    features: [
      'Exploratory visual analysis',
      'Hypothesis testing',
      'Linear, Ridge and Random Forest models',
    ],
    languages: [{ name: 'Python', share: 100 }],
    tools: [
      { name: 'pandas', share: 77 },
      { name: 'Matplotlib / Seaborn', share: 53 },
      { name: 'scikit-learn', share: 45 },
      { name: 'NumPy', share: 35 },
      { name: 'SciPy', share: 13 },
    ],
    captions: ['Rice price trend', 'Random Forest fit', 'Price by province'],
  },
  agrovision: {
    name: 'AgroVision',
    hint: 'Java farm management',
    tagline: 'Crops, water and fertilizer from one desktop.',
    features: [
      'Zone and crop tracking',
      'Irrigation automation',
      'Daily, monthly and harvest reports',
    ],
    languages: [{ name: 'Java', share: 100 }],
    tools: [{ name: 'Swing GUI', share: 60 }],
    captions: ['Simulation running', 'Dashboard'],
    docs: `${GH}/AgroVision-Farm-Management-System-Java/blob/HEAD/AVprojectReport.pdf`,
  },
  'student-performance-eda': {
    name: 'Student Performance EDA',
    hint: 'Exploratory analysis in R',
    tagline: 'What engagement data says about results.',
    features: ['Data cleaning', 'Visual exploration', 'Statistical tests in an HTML report'],
    languages: [{ name: 'R', share: 100 }],
    tools: [
      { name: 'Base R graphics', share: 28 },
      { name: 'ggplot2', share: 17 },
      { name: 'Statistical tests', share: 6 },
    ],
    captions: ['Resource visits by class', 'Class by gender', 'Visits against raised hands'],
  },
};
