export const profile = {
  name: "Ssonko Julian Paul",
  tagline: "Bridging the gap between Neuro-Symbolic AI and Scalable Software Engineering.",
  location: "Uganda",
  email: "julianssonko@gmail.com",
  phone: "+256 764568036",
  github: "https://github.com/Julienexe",
  githubUsername: "Julienexe",
  linkedin: "https://www.linkedin.com/in/julian-ssonko-2a0824269/",
  cvFile: "/Ssonko_Julian_Paul_CV.pdf",
};

export const techStack = [
  {
    title: "Intelligence",
    size: "lg",
    description: "PyTorch, TensorFlow, LLMs, Reinforcement Learning, Scikit-learn",
    items: ["PyTorch", "TensorFlow", "Transformers", "RL (DQN/PPO)", "scikit-learn", "XGBoost"],
  },
  {
    title: "Web & Backend",
    size: "md",
    description: "Django, FastAPI, React, TypeScript",
    items: ["Django", "FastAPI", "React", "TypeScript", "Flask"],
  },
  {
    title: "Mobile",
    size: "sm",
    description: "React Native, Flutter, Dart",
    items: ["React Native", "Flutter", "Dart", "Swift"],
  },
  {
    title: "Infrastructure",
    size: "sm",
    description: "Docker, AWS, GCP, Git",
    items: ["Docker", "AWS", "GCP", "Git", "Firebase", "Supabase", "Vercel", "Netlify", "Render", "Railway"],
  },
];

export type Project = {
  title: string;
  year: string;
  category: "research" | "product";
  stack: string[];
  highlights: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "ug_locations: A Flutter package for Uganda's Administrative Divisions",
    year: "2026",
    category: "product",
    stack: ["Flutter", "Dart"],
    highlights: [
      "A Flutter package providing a comprehensive list of Uganda's administrative divisions",
      "Enables fuzzy search and retrieval of districts, sub-counties, parishes, and villages",
      "Easy integration into existing Flutter applications for offline-first location-based features",
      "Support for both mobile and web platforms, ensuring broad compatibility",
    ],
    link: "https://pub.dev/packages/ug_locations",
  },
  {
    title: "Federated Dermatology Screening & Neuro-Symbolic Reasoning",
    year: "2026",
    category: "research",
    stack: ["PyTorch", "PyTorch Geometric", "TensorFlow Lite", "Transformers", "FastAPI", "Docker"],
    highlights: [
      "Privacy-preserving AI pipeline benchmarking CLIP, Florence-2, PaliGemma, LLaVA, and Qwen2.5-VL for skin disease diagnosis",
      "Federated Feature Learning (FedAvg) synchronizing ~1.45M parameters while patient images stay on-device",
      "Compressed to a 1.46MB INT8 MobileNetV3 TFLite model with <90ms real-time inference on Android",
      "Graph Attention Network over a dermatology Knowledge Graph for neuro-symbolic reasoning, reducing hallucinated medical advice",
      "Explainable deployment pipeline with Grad-CAM, ONNX/TFLite optimization, and Dockerized inference services",
    ],
  },
  {
    title: "IoT Security : Reinforcement Learning Intrusion Detection System",
    year: "2025",
    category: "research",
    stack: ["Python", "PyTorch", "TensorFlow", "FastAPI", "Docker", "RL", "Knowledge Distillation"],
    highlights: [
      "Deep Q-Learning, Self-Supervised Learning, and Knowledge Distillation for adaptive cyberattack detection",
      "Benchmarked DQN, PPO, CNN, LSTM, GAT, and Autoencoders on the RT_IOT2022 dataset",
      "SMOTE class balancing and feature normalization for large-scale network traffic analysis",
      "Dockerized FastAPI services with real-time inference APIs and an interactive analytics dashboard",
      "Teacher-student distillation for edge deployment while preserving detection accuracy",
    ],
  },
  {
    title: "Water and Pumps International : Company Website & Internal ERP",
    year: "2026",
    category: "product",
    stack: ["Django", "React", "JavaScript", "Docker"],
    highlights: [
      "Responsive public site and internal ERP sharing common form and layout components",
      "Client-facing inquiry/contact/quote forms with validation and real-time submission feedback",
      "Admin views for staff to review, manage, and route client inquiries into ERP workflows",
      "Payment UI flows and in-app notification components tied to backend email/push services",
    ],
  },
  {
    title: "Waterway ERP : Internal Admin Frontend",
    year: "2026",
    category: "product",
    stack: ["Django", "React", "JavaScript"],
    highlights: [
      "Internal dashboard views for staff to review inquiries, manage records, and track workflow status",
      "Data-fetching and state handling to keep dashboard views in sync with the Django backend",
    ],
  },
  {
    title: "Course Correct : Tutoring Platform",
    year: "2025",
    category: "product",
    stack: ["Flutter", "Dart", "C++", "Swift"],
    highlights: [
      "Cross-platform app connecting students with tutors by course unit, with session scheduling",
      "Core matching and scheduling workflows to improve accessibility to academic support",
    ],
  },
];

export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    org: "AIBOS Uganda",
    role: "Software Developer | React | React Native",
    period: "2025 - 2026",
    points: [
      "Built modular, reusable UI components for cross-platform React Native apps on Android and iOS",
      "Integrated RESTful APIs to keep frontend and backend data in sync",
      "Collaborated with designers, backend developers, and stakeholders on user-focused interfaces",
      "Debugged and optimized applications for performance and cross-device reliability",
    ],
  },
  {
    org: "Healthy Teenage Moms Foundation",
    role: "Web Developer | WordPress",
    period: "2025 - 2026",
    points: [
      "Developed, customized, and maintained corporate WordPress websites",
      "Designed responsive websites, managed plugins/themes, optimized performance and security",
      "Implemented content updates, SEO improvements, and functionality enhancements",
    ],
  },
  {
    org: "Petroleum Authority of Uganda",
    role: "Intern, ICT Department",
    period: "2025",
    points: [
      "Assisted in systems administration and software development tasks",
      "User support, system maintenance, troubleshooting, and internal IT solutions",
    ],
  },
];

export const education = [
  {
    school: "Makerere University",
    detail: "BS Computer Science",
    period: "August 2023 - Present",
    location: "Kampala",
  },
  {
    school: "St. Mary's College Kisubi",
    detail: "UACE",
    period: "February 2020 - December 2022",
    location: "Entebbe",
  },
  {
    school: "St. Henry's College Kitovu",
    detail: "UCE",
    period: "February 2016 - December 2019",
    location: "Masaka",
  },
];

export const achievement = {
  title: "1st Prize : 7th National Conference on Communications",
  org: "Uganda Communications Commission (UCC)",
  year: "July 2022",
  description:
    "Won first prize building a Django + React platform for curriculum tracking across secondary schools in Uganda.",
};
