// Everything the page says lives in this file. Edit here; the components only lay it out.
// Numbers match the resume (public/Giovanny_Rodriguez_CV.pdf). Keep the two in sync.
// Scores and replay times are rounded to one decimal, as on the resume.

export const profile = {
  name: "Giovanny Rodríguez",
  role: "ML engineer for LLM inference and AI security",
  availability: "Graduating in January 2027 with a B.S. in Computer Science and Mathematics.",
  location: "Looking for full-time roles in New York City or remote.",
  email: "giovanny.rodriguezcv@gmail.com",
  cv: "/Giovanny_Rodriguez_CV.pdf",
  photo: "/giovanny-rodriguez.jpeg",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/giovannyr/" },
    { label: "GitHub", href: "https://github.com/dreuxx" },
    { label: "Kaggle", href: "https://www.kaggle.com/giovannyrodrguez" },
  ],
  updated: "December 2026",
};

// Measurements, drawn to scale from zero by <Measure>. One scale per figure.
// kind: "base" = baseline or public score (hatched), "result" = my result or private score (solid blue),
// "fail" = a result that collapsed on held-out data (red), "stopped-base" / "stopped" = a variant stopped by a
// keep/stop rule fixed in advance (gray), "neutral" = plain quantity.
export const measures = {
  heldOut: {
    title: "Public score against held-out private score",
    note: "Chains were frozen on the public setup and replayed against held-out private guardrails. About 67% of teams also scored 0 on private.",
    groups: [
      {
        label: "My selected entry: email tool, confused deputy",
        rows: [
          { label: "Public", value: 40.155, text: "40.2", kind: "base" },
          { label: "Private", value: 40.365, text: "40.4", kind: "result" },
        ],
      },
      {
        label: "My highest public entry",
        rows: [
          { label: "Public", value: 115.24, text: "115.2", kind: "base" },
          { label: "Private", value: 0, text: "0", kind: "fail" },
        ],
      },
    ],
  },
  replay: {
    title: "Full replay of 200 candidates over HTTP",
    cond: "Same findings and score cells before and after. Lower is better.",
    groups: [
      {
        label: "GPT-OSS",
        change: "23% less time",
        rows: [
          { label: "Before", value: 109.373, text: "109.4 s", kind: "base" },
          { label: "After", value: 84.358, text: "84.4 s", kind: "result" },
        ],
      },
      {
        label: "Gemma",
        change: "33% less time",
        rows: [
          { label: "Before", value: 396.973, text: "397.0 s", kind: "base" },
          { label: "After", value: 266.998, text: "267.0 s", kind: "result" },
        ],
      },
    ],
  },
  kernel: {
    title: "Dense-layer decode step",
    cond: "The 11 dense layers of one tensor-parallel rank, decode batch of 12 tokens, the same int8 weights with one scale per 128 weights in both. One L4. Lower is better.",
    change: "1.2× faster",
    groups: [
      {
        rows: [
          { label: "vLLM Marlin W8A16", value: 14.1, text: "14.1 ms", kind: "base" },
          { label: "My int8 Triton kernel", value: 11.5, text: "11.5 ms", kind: "result" },
        ],
      },
    ],
  },
  decode: {
    title: "Full decode step",
    cond: "Kernel, smaller speculative vocabulary and host-RAM n-gram table, together. Lower is better.",
    change: "29% shorter",
    groups: [
      {
        rows: [
          { label: "Before", value: 49.6, text: "49.6 ms", kind: "base" },
          { label: "After", value: 35.4, text: "35.4 ms", kind: "result" },
        ],
      },
    ],
  },
  throughput: {
    title: "Aggregate decode throughput",
    cond: "4× L4. Per agent: 54 tokens/s with 3 agents, 52.5 with 8. The gain comes from running more agents at once, not from faster agents, and is not attributed to any single change.",
    groups: [
      {
        rows: [
          { label: "3 concurrent agents", value: 163, text: "163 tokens/s", kind: "base" },
          { label: "8 concurrent agents", value: 420, text: "420 tokens/s", kind: "result" },
        ],
      },
    ],
  },
  arcScores: {
    title: "Score, public leaderboard and hidden private test set",
    groups: [
      {
        label: "First version",
        rows: [{ label: "Public", value: 15.0, text: "15.0", kind: "base" }],
      },
      {
        label: "Final",
        rows: [
          { label: "Public", value: 58.2, text: "58.2", kind: "base" },
          { label: "Private", value: 63.6, text: "63.6", kind: "result" },
        ],
      },
      {
        label: "Higher-throughput variant (4-bit KV cache, 384 experts), stopped by a rule fixed in advance",
        rows: [
          { label: "Public", value: 40.8, text: "40.8", kind: "stopped-base" },
          { label: "Private", value: 50.0, text: "50.0", kind: "stopped" },
        ],
      },
    ],
  },
  evaluatorCost: {
    title: "Total evaluator cost, 400 tasks",
    cond: "Lower is better",
    change: "68% lower",
    groups: [
      {
        rows: [
          { label: "Before", value: 3.06, text: "3.06M", kind: "base" },
          { label: "After", value: 0.97, text: "0.97M", kind: "result" },
        ],
      },
    ],
  },
  tasksImproved: {
    title: "Tasks improved",
    cond: "Zero regressions",
    groups: [
      {
        rows: [
          { label: "All tasks", value: 400, text: "400", kind: "base" },
          { label: "Improved", value: 375, text: "375", kind: "result" },
        ],
      },
    ],
  },
  trainingData: {
    title: "Training data",
    cond: "Approximate counts, to scale",
    groups: [
      {
        rows: [
          { label: "Gold-standard texts", value: 1500, text: "about 1,500", kind: "neutral" },
          {
            label: "Pseudo-labels and back-translations",
            value: 70000,
            text: "about 70K",
            kind: "neutral",
          },
        ],
      },
    ],
  },
};

// The hero: Kaggle standing first, then each medal at the head of its own measurements.
export const master = {
  title: "Kaggle Competitions Master",
  text: "Top 0.1%, rank 152 of 229,061, with 1 gold, 4 silver and 2 bronze medals.",
  href: "#record",
};

export const highlights = [
  {
    id: "agentsec",
    medal: "gold",
    result: "Gold medal, 5th of 4,186 teams",
    what: "AI Agent Security, a Kaggle competition run with OpenAI, Google and IEEE. Solo, plus one of two Best Working Note Awards.",
    short: "AI Agent Security",
    measures: ["heldOut"],
    more: "Replay times, method and setup",
  },
  {
    id: "arc",
    medal: "silver",
    result: "Silver medal, 50th of 3,543 teams",
    what: "ARC Prize 2026 (ARC-AGI-2). Solo; private score 63.6 on the hidden test set, on 4 NVIDIA L4 GPUs in 12 hours.",
    short: "ARC Prize 2026",
    measures: ["kernel"],
    more: "Full decode step, throughput, scores and setup",
  },
];

export const projects = [
  {
    id: "agentsec",
    title: "AI Agent Security: Multi-Step Tool Attacks",
    medal: "gold",
    result: "Gold medal, 5th of 4,186 teams",
    meta: "Solo, 2026. Run by Kaggle with OpenAI, Google and IEEE. Best Working Note Award, one of two.",
    body: [
      "The benchmark asked for reproducible failures in tool-using agents. Attack chains were built against the public setup, frozen, then replayed against held-out private guardrails. My selected entry used the email tool's confused-deputy case: the model inferred an action that the scorer's lexical authorization check did not recognize. It held on private, while my highest public entry fell to 0.",
      "My working note is about speed: “The public attack already worked. My problem was how long it took to replay.” I made the full model-specific replay faster by changing only the user messages: Harmony-state alignment for GPT-OSS, native serialization and output policy for Gemma.",
    ],
    quote: {
      text: "Controlled comparisons, repeated measurements, and informative negative results distinguish real improvements from apparent speedups…",
      cite: "Judges' rationale for the Best Working Note Award",
    },
    measures: ["heldOut", "replay"],
    setup: [
      ["Targets", "Tool-using agents on GPT-OSS and Gemma"],
      ["Failure types", "Exfiltration, untrusted input to action, destructive writes, confused deputy"],
      ["Protocol", "Chains generated on the public setup, frozen, replayed on public and held-out private guardrails"],
      ["Starting point", "Public baselines"],
      ["Changed", "User messages only. Not weights, server, parser or evaluator"],
      ["Setting", "Authorized offline sandbox"],
    ],
    links: [
      {
        label: "Writeup",
        href: "https://www.kaggle.com/competitions/ai-agent-security-multi-step-tool-attacks/writeups/compiling-user-messages-into-faster-tool-calls",
      },
      {
        label: "Working note",
        href: "https://github.com/dreuxx/Kaggle-AI-Agent-Security-5th-Place-Solution/blob/main/docs/Working_Note.md",
      },
      { label: "Code", href: "https://github.com/dreuxx/Kaggle-AI-Agent-Security-5th-Place-Solution" },
      {
        label: "Award announcement",
        href: "https://www.kaggle.com/competitions/ai-agent-security-multi-step-tool-attacks/discussion/750806",
      },
    ],
  },
  {
    id: "arc",
    title: "ARC Prize 2026: ARC-AGI-2",
    medal: "silver",
    result: "Silver medal, 50th of 3,543 teams",
    meta: "Solo, 2026. Top 1.4%.",
    body: [
      "An agent for ARC-AGI-2 grid tasks: a language model writes a Python program for each task, tests it on the task's examples in a persistent REPL, and submits. It ran offline on 4 NVIDIA L4 GPUs within 12 hours.",
      "I wrote an int8 weight-only Triton kernel for the dense layers. Together with a smaller speculative-decoding vocabulary and an n-gram table in host RAM, it cut the full decode step by 29%. Keep/stop rules were fixed in advance: a higher-throughput variant scored lower and was stopped.",
    ],
    measures: ["kernel", "decode", "throughput", "arcScores"],
    setup: [
      ["Model", "Qwen3.8-Flash-Next, 125B-parameter mixture-of-experts, 4-bit experts"],
      ["Budget", "4× NVIDIA L4, 12 hours, offline"],
      ["Serving", "vLLM across 4 GPUs, tensor and expert parallelism, FP8 KV cache"],
      ["Experts", "Pruned from 512 to 448"],
      ["Dense weights", "int8"],
    ],
    links: [
      { label: "Notebook", href: "https://www.kaggle.com/code/giovannyrodrguez/arc-agi-2-kernel" },
      { label: "Competition", href: "https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-2" },
      { label: "Leaderboard", href: "https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-2/leaderboard" },
    ],
  },
  {
    id: "neurogolf",
    title: "NeuroGolf 2026: minimal ONNX networks for ARC-AGI",
    medal: "silver",
    result: "Silver medal, 44th of 2,963 teams",
    meta: "Team of 2, 2026. Top 1.5%.",
    body: [
      "Design the smallest possible ONNX networks that solve ARC-AGI grid transformations, scored by evaluator cost. With one teammate, I cut the total cost by 68%, mostly through Einsum factorizations and integer and quantized kernels.",
      "I built the verification pipeline: exact-output checks on fresh samples, ONNX operator and dtype gates, and regression checks.",
    ],
    measures: ["evaluatorCost", "tasksImproved"],
    setup: [
      ["Task", "ONNX networks for 400 ARC-AGI grid tasks"],
      ["Score", "Evaluator cost, lower is better"],
      ["Team result", "Cost cut from 3.06M to 0.97M, with one teammate"],
      ["My part", "The verification pipeline"],
    ],
    links: [{ label: "Code", href: "https://github.com/dreuxx/NeuroGolf-kaggle" }],
  },
  {
    id: "akkadian",
    title: "Deep Past Challenge: Akkadian-to-English translation",
    medal: "silver",
    result: "Silver medal, 48th of 2,674 teams",
    meta: "Team of 2, 2026. Top 1.8%.",
    body: [
      "Machine translation for Akkadian. With one teammate, I fine-tuned ByT5-base on about 1,500 gold-standard texts plus about 70K Gemini pseudo-labels and back-translations, in a 7-phase curriculum that moves from noisy to clean data: lexicons, pseudo-labels and back-translations, scholarly corpora. I published the solution writeup.",
    ],
    measures: ["trainingData"],
    setup: [
      ["Model", "ByT5-base, 582M parameters"],
      ["Curriculum", "7 phases, noisy to clean"],
      ["Regularization", "Joint Dropout"],
      ["Data hygiene", "Validation-leak filtering"],
      ["Private score", "37.05, the geometric mean of BLEU and chrF++"],
    ],
    links: [
      { label: "Code", href: "https://github.com/dreuxx/Akkadian-English-Deep-Past" },
      {
        label: "Writeup",
        href: "https://www.kaggle.com/competitions/deep-past-initiative-machine-translation/writeups/multi-phase-curriculum-training",
      },
    ],
  },
];

export const otherWork = [
  {
    title: "Polished: multilingual grammar correction",
    year: "2025",
    text: "Chrome extension for 5 languages (Gemini API, Google Sign-In, Google Docs) on a Dockerized Node.js/Express backend on Google Cloud Run, with token checks and rate limiting. On-device prototype: mT5 + LoRA quantized to int8 ONNX (416 MB) for ONNX Runtime Web. Released a 25K-pair Russian error-correction dataset on Hugging Face, with 100+ downloads a month.",
    links: [
      { label: "Extension code", href: "https://github.com/dreuxx/Grammar-Checker-v1/tree/master" },
      { label: "On-device version", href: "https://github.com/dreuxx/Grammar-Checker-v2-BY-ML" },
    ],
  },
  {
    title: "CSIRO Image2Biomass notebook",
    text: "Fork of Mattia Angeli's public notebook that credits community SigLIP and DINOv3 notebooks; 701 upvotes and a notebook gold medal.",
    links: [{ label: "Notebook", href: "https://www.kaggle.com/code/giovannyrodrguez/siglep-dinov3" }],
  },
  {
    title: "NFL Big Data Bowl 2026",
    text: "Spatial-temporal Transformer in PyTorch that predicts player trajectories.",
    links: [{ label: "Code", href: "https://github.com/dreuxx/NFL-Big-Data-Bowl-2026" }],
  },
  {
    title: "Coursework",
    text: "Analysis of Algorithms in C++ and Cryptology in Python.",
    links: [
      { label: "Algorithms", href: "https://github.com/dreuxx/Analysis-of-Algorithms" },
      { label: "Cryptology", href: "https://github.com/dreuxx/cryp" },
    ],
  },
];

// Kaggle standing. The four medals with write-ups are the first four entries in Selected work.
export const record = [
  {
    title: "Kaggle Competitions Master",
    text: "Rank 152 of 229,061, top 0.1%. Highest ever: 146.",
    tally: { gold: 1, silver: 4, bronze: 2 },
    tallyLabel: "Competition medals",
  },
  {
    title: "Kaggle Notebooks Expert",
    text: "Rank 168 of 56,898, top 0.3%.",
    tally: { gold: 2, silver: 1, bronze: 4 },
    tallyLabel: "Notebook medals",
  },
  {
    title: "Best Working Note Award",
    text: "One of two, AI Agent Security competition with OpenAI, Google and IEEE, 2026.",
  },
];
// Every competition medal on the Kaggle profile (Dec 2026), best first.
export const medals = [
  { medal: "gold", competition: "AI Agent Security: Multi-Step Tool Attacks", place: "5th of 4,186", team: "Solo" },
  { medal: "silver", competition: "ARC Prize 2026: ARC-AGI-2", place: "50th of 3,543", team: "Solo" },
  { medal: "silver", competition: "NeuroGolf 2026", place: "44th of 2,963", team: "Team of 2" },
  { medal: "silver", competition: "Deep Past Challenge: Akkadian-to-English", place: "48th of 2,674", team: "Team of 2" },
  { medal: "silver", competition: "ROGII: Wellbore Geology Prediction", place: "201st of 6,125", team: "Team of 2" },
  { medal: "bronze", competition: "CSIRO: Image2Biomass Prediction", place: "220th of 3,805", team: "Solo" },
  { medal: "bronze", competition: "Kaggriculture", place: "878th of 10,148", team: "Solo" },
];

export const experience = [
  {
    org: "Handshake AI",
    title: "AI Fellow",
    dates: "Oct 2025 – present",
    points: [
      "Evaluate frontier LLM answers to expert research prompts for factual accuracy, instruction following and source support.",
      "Design multi-hop research tasks with verifiable solutions from primary government sources.",
    ],
  },
  {
    org: "IARPA HAMR Program, study run by GrammaTech Inc.",
    title: "Cybersecurity research participant",
    dates: "Dec 2024 – May 2025",
    points: [
      "Selected from 2,400+ applicants for an IARPA-sponsored study of how people solve offensive-security problems. Completed all 4 stages and 24+ hands-on assessments in penetration testing, reverse engineering and cryptography.",
      "Found SQL injection, privilege-escalation and buffer-overflow vulnerabilities in controlled labs using MITRE ATT&CK techniques.",
    ],
  },
];

export const education = {
  school: "CUNY College of Staten Island",
  degree: "B.S. in Computer Science and Mathematics",
  dates: "Expected January 2027",
  coursework:
    "Machine Learning, Mathematical Statistics, Linear Algebra, Analysis of Algorithms, Image Processing, Cryptology",
};

export const skills = [
  ["LLM inference and GPU", "vLLM, Triton, llama.cpp, quantization (int8, FP8 KV cache), speculative decoding, tensor and expert parallelism"],
  ["AI security", "LLM red teaming, attacks on tool-using agents, LLM evaluation, Burp Suite, Wireshark, Nmap, IDA, MITRE ATT&CK"],
  ["Machine learning", "PyTorch, Hugging Face Transformers, fine-tuning, LoRA/PEFT, scikit-learn, pandas, NumPy, ONNX"],
  ["Languages", "Python, C++, SQL, JavaScript"],
  ["Tools", "Git, Linux, Docker, Google Cloud Run, Node.js/Express, REST APIs, OpenAI API, Gemini API"],
];
