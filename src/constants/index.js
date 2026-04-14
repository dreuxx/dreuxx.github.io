import {
  backend,
  creator,
  mobile,
  web,
  css,
  python,
  git,
  html,
  javascript,
  nodejs,
  reactjs,
  tailwind,
  typescript,
  java,
  c,
  aws,
  mysql,
  logo,
  csiroKaggle,
  grammatech,
  handshake,
  grammarChecker,
  akkadianTop47,
  nfl,
  collecting
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Machine Learning Engineer",
    icon: creator,
  },
  {
    title: "AI Research Engineer",
    icon: web,
  },
  {
    title: "Cybersecurity Researcher",
    icon: backend,
  },
  {
    title: "Software Engineer",
    icon: mobile,
  },
];

const technologies = [
  {
    name: "Python",
    icon: python,
  },
  {
    name: "C++",
    icon: c,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "SQL",
    icon: mysql,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
];

const experiences = [
  {
    title: "AI Fellow",
    company_name: "Handshake",
    icon: handshake,
    iconBg: "#383E56",
    date: "Oct 2025 - Present",
    points: [
      "Entrusted with sensitive internal AI initiatives; specific details withheld due to contractual confidentiality obligations.",
      "Contributing to applied machine learning work at the intersection of large language models and product experience.",
    ],
  },
  {
    title: "Cybersecurity Research Participant — IARPA HAMR Program",
    company_name: "GrammaTech Inc.",
    icon: grammatech,
    iconBg: "#383E56",
    date: "Dec 2024 - May 2025",
    points: [
      "Selected from the top 8% of 2,400+ applicants and completed all exercises across 4 progressive stages of an Advanced Penetration Testing & Security Assessment program with the University of Newcastle and Social Machines UK.",
      "Identified SQL injection points, privilege escalation paths, and buffer overflow vulnerabilities in controlled environments, applying reconnaissance, exploitation, and post-exploitation techniques aligned with the MITRE ATT&CK framework.",
      "Executed 24+ technical assessments, including network penetration testing, web application security reviews, binary reverse engineering, cryptographic challenges, and account takeover simulation.",
      "Contributed to IARPA's cognitive research on how humans solve cybersecurity challenges and the impact of human-AI collaboration in security contexts.",
      "Ensured strict compliance with 32 CFR § 2001 and NIST SP 800-53 standards.",
    ],
  },
];

const projects = [
  {
    name: "Grammar Correction Ecosystem",
    description:
      "Lightweight 32M-parameter Transformer adapted from a research HRM architecture (vs 250M in mT5-small) with 85% accuracy via LoRA fine-tuning. Ships as a Chrome extension with 14-language support, OAuth, and direct Google Docs editing. Browser-native inference using optimized mT5-LoRA + compressed 416MB ONNX models; quantization and attention-head pruning cut latency from 2s → 400ms and size by 50%.",
    tags: [
      {
        name: "PyTorch",
        color: "blue-text-gradient",
      },
      {
        name: "LoRA",
        color: "green-text-gradient",
      },
      {
        name: "ONNX",
        color: "pink-text-gradient",
      },
      {
        name: "Chrome Extension",
        color: "yellow-text-gradient",
      },
      {
        name: "OpenAI API",
        color: "orange-text-gradient",
      },
    ],
    image: grammarChecker,
    source_code_link: "https://github.com/dreuxx/Grammar-Checker-v2-BY-ML",
  },
  {
    name: "NFL Big Data Bowl 2026 — Trajectory Prediction Transformer",
    description:
      "Spatial-Temporal Transformer in PyTorch predicting player movements via Multi-Head Attention over intra-team interactions and temporal dynamics. High-throughput feature pipeline with multiprocessing for kinematic and geometric (Voronoi) features. Mixed Precision (AMP) training with a custom Temporal Huber Loss achieved RMSE 0.518 yards on unseen test data. Code also published on Kaggle as ml-nlf.",
    tags: [
      {
        name: "PyTorch",
        color: "blue-text-gradient",
      },
      {
        name: "Transformers",
        color: "green-text-gradient",
      },
      {
        name: "Multi-Head Attention",
        color: "pink-text-gradient",
      },
      {
        name: "Mixed Precision",
        color: "purple-text-gradient",
      },
      {
        name: "Voronoi Features",
        color: "yellow-text-gradient",
      },
    ],
    image: nfl,
    source_code_link: "https://github.com/dreuxx/NFL-Big-Data-Bowl-2026",
  },
  {
    name: "Akkadian Machine Translation — Kaggle Silver Medal (47th / 2,674, Top 1.8%)",
    description:
      "Fine-tuned ByT5-base (582M params, FP32) to translate ancient Akkadian cuneiform (~1950 BC) into English from only ~1,500 gold parallel sentences — a language with fewer than 20 living readers. 5-stage curriculum learning (dictionary, pseudo-labels, back-translation, PDF-extracted, gold) with dropout 0.3, label smoothing, gradient clipping. Generated ~70K pseudo-labels via Gemini API with dictionary-guided few-shot prompts. Best submission: 37.05 private LB (TrainAKka v166). Full methodology published as the official Multi-Phase Curriculum Training writeup on Kaggle.",
    tags: [
      {
        name: "ByT5",
        color: "blue-text-gradient",
      },
      {
        name: "Kaggle Silver",
        color: "green-text-gradient",
      },
      {
        name: "Curriculum Learning",
        color: "pink-text-gradient",
      },
      {
        name: "Gemini API",
        color: "yellow-text-gradient",
      },
      {
        name: "Low-Resource NMT",
        color: "orange-text-gradient",
      },
    ],
    image: akkadianTop47,
    source_code_link:
      "https://www.kaggle.com/competitions/deep-past-initiative-machine-translation/writeups/multi-phase-curriculum-training",
  },
  {
    name: "CSIRO Biomass — SigLIP + DINOv3 Ensemble (701 upvotes)",
    description:
      "Top-voted public Kaggle notebook for the CSIRO Biomass competition. Combines Google SigLIP-SO400M and DINOv3 vision backbones into a single inference pipeline for biomass estimation from satellite imagery, with pseudo-segmentation preprocessing and careful ensembling. Two companion notebooks — DINOv2 Pseudo-Segmentation (42 upvotes) and Dinov2 CV:65 LB:67 (19 upvotes) — document the full modeling progression.",
    tags: [
      {
        name: "SigLIP",
        color: "blue-text-gradient",
      },
      {
        name: "DINOv3",
        color: "green-text-gradient",
      },
      {
        name: "Vision Transformers",
        color: "pink-text-gradient",
      },
      {
        name: "Remote Sensing",
        color: "purple-text-gradient",
      },
      {
        name: "Kaggle (701↑)",
        color: "yellow-text-gradient",
      },
    ],
    image: csiroKaggle,
    source_code_link:
      "https://www.kaggle.com/code/giovannyrodrguez/siglep-dinov3",
  },
  {
    name: "Game Automation Framework",
    description:
      "Python bot for Rise of Kingdoms automating resource gathering, alliance management, and battle strategy. Uses OpenCV for game-state recognition, PyAutoGUI for interaction, and ADB for mobile device control. Transformed a 7-hour daily manual process into a 54-minute automated run, saving 15+ hours weekly.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "OpenCV",
        color: "green-text-gradient",
      },
      {
        name: "PyAutoGUI",
        color: "pink-text-gradient",
      },
      {
        name: "ADB",
        color: "purple-text-gradient",
      },
      {
        name: "Automation",
        color: "yellow-text-gradient",
      },
    ],
    image: collecting,
    source_code_link: "https://github.com/dreuxx/Rise-of-Kingdoms-Bot-Update",
  },
  {
    name: "CSC 475 — Computer Vision Midterm (Image Classification)",
    description:
      "Coursework midterm for CSC 475 at CUNY. Built image-classification pipelines over three benchmark datasets: Animal Faces, Dandelion Images, and Labeled Faces in the Wild (LFW). Explored feature extraction, transfer learning, and evaluation across balanced vs imbalanced class distributions.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Computer Vision",
        color: "green-text-gradient",
      },
      {
        name: "Transfer Learning",
        color: "pink-text-gradient",
      },
      {
        name: "CUNY CSC 475",
        color: "yellow-text-gradient",
      },
    ],
    image: logo,
    source_code_link:
      "https://www.kaggle.com/code/giovannyrodrguez/csc-475-midterm",
  },
  {
    name: "Analysis of Algorithms — CSC 382",
    description:
      "Coursework for Analysis of Algorithms at CUNY. Implementations of classical algorithms in C++: divide-and-conquer, dynamic programming, greedy strategies, graph algorithms, and amortized analysis, with runtime/correctness write-ups across five projects.",
    tags: [
      {
        name: "C++",
        color: "blue-text-gradient",
      },
      {
        name: "Algorithms",
        color: "green-text-gradient",
      },
      {
        name: "Dynamic Programming",
        color: "pink-text-gradient",
      },
      {
        name: "Graph Theory",
        color: "purple-text-gradient",
      },
      {
        name: "CUNY CSC 382",
        color: "yellow-text-gradient",
      },
    ],
    image: logo,
    source_code_link: "https://github.com/dreuxx/Analysis-of-Algorithms",
  },
  {
    name: "Cryptology — CSC 329",
    description:
      "Coursework on cryptographic primitives and protocols: classical ciphers, modular arithmetic, symmetric-key schemes, hash functions, and public-key cryptography (RSA, Diffie-Hellman). Implementations and experiments in Python.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Cryptography",
        color: "green-text-gradient",
      },
      {
        name: "Number Theory",
        color: "pink-text-gradient",
      },
      {
        name: "RSA",
        color: "purple-text-gradient",
      },
      {
        name: "Security",
        color: "yellow-text-gradient",
      },
    ],
    image: logo,
    source_code_link: "https://github.com/dreuxx/cryp",
  },
];

export { services, technologies, experiences, projects };
