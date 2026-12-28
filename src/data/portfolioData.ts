import { ArchiveModule } from '../types';

export const EXPLORATION_MODULES = [
  {
    number: 'MODULE — A.1',
    title: 'Neural Architectures & AI',
    text: 'STUDIES IN DEEP LEARNING ARCHITECTURES. MODELS TESTED UNDER STRESS. LOSS SURFACES PUSHED UNTIL PATTERNS CONVERGE INTO RELIABLE DECISIONS.'
  },
  {
    number: 'MODULE — A.2',
    title: 'Robotics & Telemetry',
    text: 'EXPERIMENTS WITH PHYSICAL HARDWARE AND REAL-TIME CONTROL LOOPS. WHERE SENSOR NOISE, ACTUATION, AND LATENCY SHAPE THE OUTCOME.'
  },
  {
    number: 'MODULE — A.3',
    title: 'Full-Stack Topologies',
    text: 'SYSTEMS EXAMINED THROUGH SCALE AND RESILIENCE. DECOUPLED MICROSERVICES BALANCED WITH SUB-SECOND RESPONSE TIMES.'
  },
  {
    number: 'MODULE — A.4',
    title: 'Software & Cloud Architecture',
    text: 'ARCHITECTING RESILIENT BACKENDS ACROSS MONOLITHIC, MICROSERVICES, SERVERLESS, AND HYBRID CLOUD DEPLOYMENTS.'
  }
];

export const ARCHIVE_MODULES: ArchiveModule[] = [
  {
    id: 'mod-1',
    code: 'MOD — I/SN',
    index: '// 001',
    title: 'AI & DEEP LEARNING',
    description: 'EXPLORATIONS IN GENERATIVE AI, NEURAL CLASSIFIERS, AND UNSUPERVISED CLUSTERING. ARCHITECTURES BUILT TO EXTRACT STRUCTURE FROM HIGH-DIMENSIONAL DATA.',
    highlightWords: ['GENERATIVE AI,', 'UNSUPERVISED CLUSTERING.', 'HIGH-DIMENSIONAL DATA.'],
    year: '2024—2026',
    tags: ['GEMINI-API', 'SCIKIT-LEARN', 'DEEP LEARNING'],
    previewImage: '/assets/glitch_hood.jpg'
  },
  {
    id: 'mod-2',
    code: 'MOD — II/SN',
    index: '// 002',
    title: 'ROBOTICS & EMBEDDED',
    description: 'AUTONOMOUS SYSTEMS, MICROCONTROLLERS, AND SENSOR FUSION. TESTING PHYSICAL CONVERGENCE BETWEEN FIRMWARE LOGIC AND MECHANICAL REALITY.',
    highlightWords: ['AUTONOMOUS SYSTEMS,', 'SENSOR FUSION.', 'MECHANICAL REALITY.'],
    year: '2023—2025',
    tags: ['ESP32', 'RFID', 'ACTUATORS'],
    previewImage: '/assets/sydney.jpg'
  },
  {
    id: 'mod-3',
    code: 'MOD — III/SN',
    index: '// 003',
    title: 'FULL-STACK PLATFORMS',
    description: 'HIGH-THROUGHPUT WEB APPLICATIONS, REACT INTERFACES, AND MODULAR APIS. BUILT FOR PRECISION, SECURITY, AND FRICTIONLESS USER CONTROL.',
    highlightWords: ['HIGH-THROUGHPUT', 'MODULAR APIS.', 'FRICTIONLESS USER CONTROL.'],
    year: '2022—2026',
    tags: ['REACT.JS', 'NODE.JS', 'MONGODB'],
    previewImage: '/assets/smoke_ink.jpg'
  },
  {
    id: 'mod-4',
    code: 'MOD — IV/SN',
    index: '// 004',
    title: 'SATELLITE VISION RESEARCH',
    description: 'ONGOING EXPERIMENTATION IN SENTINEL-2 SATELLITE IMAGE PROCESSING, ENHANCEMENT AND DEEP-LEARNING-BASED SUPER-RESOLUTION WITH QUANTITATIVE EVALUATION.',
    highlightWords: ['SENTINEL-2', 'SUPER-RESOLUTION,', 'QUANTITATIVE EVALUATION'],
    year: 'IN PROGRESS',
    tags: ['SENTINEL-2', 'SUPER-RESOLUTION', 'EVALUATION'],
    previewImage: '/assets/conceptual_woman.jpg'
  },
  {
    id: 'mod-5',
    code: 'MOD — V/SN',
    index: '// 005',
    title: 'CLOUD & ARCHITECTURE',
    description: 'ARCHITECTING RESILIENT BACKENDS, DECOUPLED SERVICE TOPOLOGIES, AND MODERN DEPLOYMENT MODELS: MONOLITH, MICROSERVICES, AND SERVERLESS.',
    highlightWords: ['RESILIENT BACKENDS,', 'DECOUPLED SERVICE TOPOLOGIES.', 'SERVERLESS.'],
    year: '2024—2026',
    tags: ['MICROSERVICES', 'SERVERLESS', 'HYBRID CLOUD'],
    previewImage: '/assets/plastic_wrap.jpg'
  }
];
