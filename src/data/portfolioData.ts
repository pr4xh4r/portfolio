export interface Project {
  id: string;
  title: string;
  categoryLabel: string;
  access: 'public' | 'private';
  status: string;
  year: string;
  description: string;
  longDescription: string;
  tags: string[];
  github?: string;
  demo?: string;
  highlights: string[];
}

export interface HardwareItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  logUrl: string;
}

export interface SkillItem {
  name: string;
  level: number;
  tier: 'CORE' | 'ADVANCED' | 'FAMILIAR';
  icon: string;
  detail: string;
}

export interface SkillCategory {
  sector: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  logo?: string;
  isFounder?: boolean;
  highlights: string[];
  technologies: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'pr4xh4r',
    handle: 'pr4xh4r',
    tagline: 'Physical AI Developer · Founder of Build X',
    bio: 'Physical AI developer and founder of Build X. Building edge AI pipelines, computer vision systems, and autonomous robotics hardware.',
    location: 'India (Remote)',
    status: 'AVAILABLE FOR COLLABORATION',
    github: 'https://github.com/pr4xh4r',
    linkedin: 'https://linkedin.com/in/pr4xh4r',
    twitter: 'https://x.com/pr4xh4r',
    email: 'pr4xh4r@gmail.com',
  },

  telemetry: {
    yearsExp: '4+',
    missionsCompleted: '4 Builds',
    availability: 'Edge AI',
    latency: 'Pi + MCU',
    codeUnitsCrafted: 'Hardware + AI',
  },

  skills: [
    {
      sector: '01',
      title: 'Languages',
      description: '',
      skills: [
        { name: 'Python', level: 92, tier: 'CORE', icon: '', detail: '' },
        { name: 'C / C++', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'TypeScript / JavaScript', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Dart & Flutter', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Go', level: 80, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Rust', level: 74, tier: 'FAMILIAR', icon: '', detail: '' },
        { name: 'SQL', level: 85, tier: 'CORE', icon: '', detail: '' },
      ],
    },
    {
      sector: '02',
      title: 'Robotics & Hardware',
      description: '',
      skills: [
        { name: 'Raspberry Pi', level: 92, tier: 'CORE', icon: '', detail: '' },
        { name: 'Arduino', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'L298N & Motor Control', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'PID Control', level: 84, tier: 'CORE', icon: '', detail: '' },
        { name: 'Ultrasonic & NIR / LiDAR', level: 85, tier: 'CORE', icon: '', detail: '' },
        { name: 'SPI LCDs & GPIO', level: 85, tier: 'CORE', icon: '', detail: '' },
        { name: 'Blender CAD', level: 80, tier: 'ADVANCED', icon: '', detail: '' },
      ],
    },
    {
      sector: '03',
      title: 'Vision & Local AI',
      description: '',
      skills: [
        { name: 'OpenCV', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'YOLOv8', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'Ollama & TinyLlama', level: 86, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'ChromaDB RAG', level: 85, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Vosk Offline Speech', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'OCR & Face Recognition', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
      ],
    },
    {
      sector: '04',
      title: 'Software & Infrastructure',
      description: '',
      skills: [
        { name: 'React & Next.js', level: 92, tier: 'CORE', icon: '', detail: '' },
        { name: 'Node.js & Hono', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'Flask & Socket.IO', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'PostgreSQL & Drizzle', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'Redis & BullMQ', level: 85, tier: 'CORE', icon: '', detail: '' },
        { name: 'MongoDB & SQLite', level: 84, tier: 'CORE', icon: '', detail: '' },
        { name: 'MQTT & TDLib', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Docker & Linux', level: 86, tier: 'CORE', icon: '', detail: '' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'agyp',
      title: 'agyp',
      categoryLabel: 'Cross-Platform CLI',
      access: 'public',
      status: 'Open Source',
      year: '2026',
      description:
        'A zero-dependency CLI and terminal profile manager for Antigravity CLI (agy) on Windows, Linux, and macOS. Keeps multiple Google accounts isolated with encrypted local credentials, tracks rolling quota windows, and lets you switch profiles in one command.',
      longDescription:
        'Built purely on the Python 3.8+ standard library with no runtime dependencies. Each profile lives in an isolated directory with OS-protected credentials, live 5-hour/weekly quota checks, and native sh, PowerShell, and batch installers.',
      tags: ['Python', 'CLI', 'Cross-Platform', 'OAuth Isolation', 'pytest'],
      github: 'https://github.com/pr4xh4r/agyp',
      highlights: [
        'Zero external runtime dependencies — runs on Python 3.8+ across Linux, macOS, and Windows.',
        'Shows rolling 5-hour and weekly quota status per profile before launching a session.',
        'Isolates tokens and browser sessions per profile so switching accounts never causes conflicts.',
      ],
    },
    {
      id: 'cryptocompanion',
      title: 'CryptoCompanion',
      categoryLabel: 'Full-Stack SaaS',
      access: 'private',
      status: 'Private',
      year: '2026',
      description:
        'A crypto portfolio tracker, trading journal, alert system, and research app where users connect read-only exchange APIs—no trading execution and no custody.',
      longDescription:
        'Organized as a Bun + Turborepo monorepo with Next.js 16 and Lightweight Charts on the web/admin clients and a Hono API backed by PostgreSQL (Drizzle ORM), Redis/BullMQ background workers, CCXT exchange sync, Better Auth, and Grammy Telegram alerts.',
      tags: ['Next.js 16', 'TypeScript', 'Hono', 'PostgreSQL + Drizzle', 'Redis + BullMQ', 'CCXT'],
      highlights: [
        'Monorepo architecture separating web, admin, API, workers, and shared domain packages.',
        'Read-only exchange syncing via CCXT with queued background jobs in BullMQ + Redis.',
        'Includes interactive candlestick charts, trading journal entries, and Telegram alert delivery.',
      ],
    },
    {
      id: 'filo',
      title: 'Filo',
      categoryLabel: 'Mobile Encrypted Vault',
      access: 'private',
      status: 'Private',
      year: '2026',
      description:
        'A zero-knowledge encrypted cloud storage and file manager for iOS and Android that stores files in your own Telegram account via MTProto TDLib—with zero developer servers and zero telemetry.',
      longDescription:
        'Built with Flutter, Riverpod, and local encrypted SQLite. Encrypts files on-device with chunked AES-256-GCM and Argon2id key derivation wrapped in iOS Keychain / Android Keystore, plus a local 127.0.0.1 loopback proxy for Range-seek media playback.',
      tags: ['Flutter', 'Dart', 'TDLib MTProto', 'AES-256-GCM', 'Argon2id', 'SQLite'],
      highlights: [
        'On-device chunked AES-256-GCM encryption with Argon2id key derivation and hardware keystore wrapping.',
        'Local 127.0.0.1 decrypting HTTP proxy streams video/audio with seek support without writing plaintext to disk.',
        'Native Android foreground transfer service and encrypted index snapshot recovery across devices.',
      ],
    },
    {
      id: 'wagr',
      title: 'Wagr',
      categoryLabel: 'Multiplayer Mini App',
      access: 'private',
      status: 'Private',
      year: '2026',
      description:
        'A real-time 1v1 multiplayer games platform built as a Telegram Mini App—supporting Chess, Ludo, Connect Four, Tic Tac Toe, Rock Paper Scissors, Coin Flip, and Dice Duel.',
      longDescription:
        'React 19 + TypeScript frontend paired with a Node.js + Socket.IO server backed by Redis adapter pub/sub and MongoDB. Runs server-side move validation, matchmaking, Telegram initData verification, and Star balance handling behind Docker and Caddy.',
      tags: ['React 19', 'TypeScript', 'Node.js', 'Socket.IO', 'Redis', 'MongoDB'],
      highlights: [
        'Server-authoritative game engines and move validation for Chess (chess.js), Ludo, and board games.',
        'Horizontal multi-replica Socket.IO scaling using @socket.io/redis-adapter and per-user rate limiting.',
        'Integrated Telegram Bot + Mini App initData authentication and Star purchase verification.',
      ],
    },
  ] as Project[],

  hardware: [
    {
      id: 'hw-krishimitra',
      title: 'Krishi Mitra',
      category: 'Farm Rover',
      description:
        'A 30 × 40 cm farm rover we built for Smart India Hackathon (Team Vivant). We modeled the chassis in Blender and mounted a camera, NIR sensor, and LiDAR so it can move between crop rows, spot leaf disease like wheat rust, map infected areas, and spray only the affected plants.',
      tags: ['Blender CAD', 'NIR + LiDAR', 'Computer Vision', 'Sprayer Arm'],
      logUrl: 'https://github.com/pr4xh4r/Krishi-Mitra',
    },
    {
      id: 'hw-emo',
      title: 'EMO',
      category: 'Offline Pi 4 Robot',
      description:
        'A Raspberry Pi 4 teaching robot built with cardboard and thermocol that works completely without Wi-Fi. Say "EMO" to ask questions from textbook PDFs (TinyLlama + ChromaDB and Vosk voice), it learns faces with OpenCV, avoids walls with ultrasonic sensors, shows animated eyes on a 128×64 LCD, and responds to Telegram commands.',
      tags: ['Raspberry Pi 4', 'TinyLlama + ChromaDB', 'Vosk', 'OpenCV', 'ST7565 LCD'],
      logUrl: 'https://github.com/pr4xh4r/emo',
    },
    {
      id: 'hw-smartcar',
      title: 'SmartCar',
      category: 'Pi 3 Robot Car',
      description:
        'A 4-wheel Raspberry Pi 3 car driven by an L298N board and a Pi Camera. It follows black lines using PID, stops at red traffic lights, parks itself on green markers, brakes before obstacles, and can be driven from a local Flask hotspot page, a Telegram bot, or an MQTT web panel.',
      tags: ['Raspberry Pi 3', 'OpenCV + PID', 'L298N', 'Flask + SocketIO', 'MQTT'],
      logUrl: 'https://github.com/pr4xh4r/SmartCar',
    },
    {
      id: 'hw-smartpark',
      title: 'SmartPark AI',
      category: 'Parking Prototype',
      description:
        'A scale parking setup using an Arduino Uno, ultrasonic sensors at each bay, an overhead Pi Camera running YOLOv8 and OpenCV, a 128×64 SPI LCD, status LEDs, and a buzzer. It checks each parking slot using both the camera and distance sensors and sends live slot updates over Socket.IO.',
      tags: ['YOLOv8', 'Raspberry Pi + Arduino', 'HC-SR04', 'OpenCV + OCR', 'Socket.IO'],
      logUrl: 'https://github.com/pr4xh4r/SmartParkAI',
    },
  ] as HardwareItem[],

  experience: [
    {
      id: 'exp-buildx',
      period: '2024 - Present',
      role: 'Founder & Physical AI Developer',
      organization: 'Build X',
      location: 'India · Remote',
      logo: '/buildx_logo.png',
      isFounder: true,
      technologies: ['Python', 'Raspberry Pi', 'OpenCV', 'YOLOv8', 'Arduino', 'TypeScript'],
      highlights: [
        'Started Build X to bring together people building practical robotics, local AI tools, and hardware projects.',
        'Built working prototypes combining cameras, local LLMs, ultrasonic sensors, and motor drivers on Raspberry Pi and Arduino.',
        'Wrote the web dashboards, Flask/Socket.IO servers, and Telegram controls needed to run and test hardware from a laptop or phone.',
      ],
    },
    {
      id: 'exp-independent',
      period: '2022 - Present',
      role: 'Hardware & Full-Stack Builder',
      organization: 'Open-Source Hardware & Hackathons',
      location: 'India',
      technologies: ['C / C++', 'Python', 'Flask', 'MQTT', 'Socket.IO', 'Linux'],
      highlights: [
        'Built Krishi Mitra for Smart India Hackathon (Team Vivant) to detect crop disease and spray only infected plants.',
        'Put together offline Pi robots (EMO, SmartCar) and the SmartPark AI test bench for live demos and exhibitions.',
        'Set up headless Linux scripts, systemd startup services, and camera calibration tools so demos boot reliably.',
      ],
    },
  ] as ExperienceItem[],
};
