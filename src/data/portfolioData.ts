export interface BuildSpec {
  label: string;
  value: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface InstallCommand {
  os: 'Linux' | 'macOS' | 'Windows';
  command: string;
  note?: string;
}

export interface UsageExample {
  cmd: string;
  desc: string;
}

export interface SimpleDocsView {
  tagline: string;
  description: string;
  specs: BuildSpec[];
  benefits: string[];
  stepsTitle: string;
  stepsSubtitle: string;
  steps: PipelineStep[];
  ctaHint?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  categoryLabel: string;
  access: 'public' | 'private';
  status: string;
  year: string;
  cardMeta: string;
  cardCommand: string;
  description: string;
  longDescription: string;
  tags: string[];
  github?: string;
  actionLabel: string;
  demo?: string;
  specs: BuildSpec[];
  highlights: string[];
  pipelineTitle: string;
  pipelineSubtitle: string;
  pipelineSteps: PipelineStep[];
  quickCommand?: string;
  installCommands?: InstallCommand[];
  usageExamples?: UsageExample[];
  simple: SimpleDocsView;
}

export interface HardwareItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  cardMeta: string;
  cardCommand: string;
  description: string;
  longDescription: string;
  tags: string[];
  logUrl: string;
  actionLabel: string;
  specs: BuildSpec[];
  highlights: string[];
  pipelineTitle: string;
  pipelineSubtitle: string;
  pipelineSteps: PipelineStep[];
  simple: SimpleDocsView;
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
      title: 'Languages & Systems',
      description: '',
      skills: [
        { name: 'C', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'C++', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'Rust', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Python', level: 94, tier: 'CORE', icon: '', detail: '' },
        { name: 'Linux', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'CMake', level: 85, tier: 'CORE', icon: '', detail: '' },
        { name: 'Eigen', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Git', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'GitHub', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Docker', level: 86, tier: 'CORE', icon: '', detail: '' },
      ],
    },
    {
      sector: '02',
      title: 'Embedded & Real-Time',
      description: '',
      skills: [
        { name: 'Arduino', level: 92, tier: 'CORE', icon: '', detail: '' },
        { name: 'STM32', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'ESP32', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Raspberry Pi', level: 94, tier: 'CORE', icon: '', detail: '' },
        { name: 'RTOS', level: 85, tier: 'CORE', icon: '', detail: '' },
        { name: 'Real-Time Systems', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'Interfaces & Protocols', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'Sensors', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'PID Control', level: 88, tier: 'CORE', icon: '', detail: '' },
      ],
    },
    {
      sector: '03',
      title: 'Robotics & Simulation',
      description: '',
      skills: [
        { name: 'ROS / ROS 2', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'MoveIt 2', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Nav2', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Digital Twin', level: 85, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Isaac Lab 3.0', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'NVIDIA Warp', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'OpenUSD', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'MuJoCo', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'Gazebo', level: 85, tier: 'CORE', icon: '', detail: '' },
        { name: 'Newton', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Cosmos 3', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Hardware Simulation / Emulation', level: 86, tier: 'CORE', icon: '', detail: '' },
      ],
    },
    {
      sector: '04',
      title: 'Physical AI & Models',
      description: '',
      skills: [
        { name: 'PyTorch', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Deep Learning (DL)', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'Computer Vision', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'OpenCV', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Open3D / PCL', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Reinforcement Learning (RL)', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'Imitation Learning (IL)', level: 85, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'VLA', level: 84, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'LeRobot', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'GR00T 2', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'SmolVLA', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'π0 / π0.5 (openpi)', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'OpenVLA', level: 82, tier: 'ADVANCED', icon: '', detail: '' },
      ],
    },
    {
      sector: '05',
      title: 'Edge AI & Deployment',
      description: '',
      skills: [
        { name: 'Edge Deployment', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'Edge Inference', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'TensorRT', level: 86, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'ONNX', level: 86, tier: 'CORE', icon: '', detail: '' },
        { name: 'Model Quantization', level: 86, tier: 'ADVANCED', icon: '', detail: '' },
        { name: 'TinyML', level: 85, tier: 'CORE', icon: '', detail: '' },
      ],
    },
    {
      sector: '06',
      title: 'Software',
      description: '',
      skills: [
        { name: 'Vibe Coding', level: 92, tier: 'CORE', icon: '', detail: '' },
        { name: 'Agentic Coding', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Rapid Prototyping', level: 92, tier: 'CORE', icon: '', detail: '' },
        { name: 'SaaS', level: 88, tier: 'CORE', icon: '', detail: '' },
        { name: 'Automation', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Bots & Mini Apps', level: 90, tier: 'CORE', icon: '', detail: '' },
        { name: 'Rapid MVP Shipping', level: 90, tier: 'CORE', icon: '', detail: '' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'agyp',
      title: 'agyp',
      tagline: 'Multi-account profile switcher for Antigravity-cli',
      categoryLabel: 'Cross-Platform CLI',
      access: 'public',
      status: 'Open Source',
      year: '2026',
      cardMeta: 'CLI · Python 3.8+ · MIT',
      cardCommand: '$ agyp next',
      description:
        'Switch Google Antigravity CLI profiles from one terminal menu, track 5-hour and weekly Gemini and Claude quotas side by side, and isolate credentials across accounts.',
      longDescription:
        'Switch Google Antigravity CLI profiles from one terminal menu, track 5-hour and weekly Gemini and Claude quotas side by side, and isolate credentials across accounts.',
      tags: ['Python 3.8+', 'Zero Deps', 'TUI', 'Keyring', 'MIT'],
      github: 'https://github.com/pr4xh4r/agyp',
      actionLabel: 'GitHub',
      specs: [
        { label: 'Runtime', value: 'Python 3.8+ (stdlib)' },
        { label: 'Platforms', value: 'Linux, macOS, Windows' },
        { label: 'Credentials', value: 'Keychain / Secret Service' },
        { label: 'License', value: 'MIT' },
      ],
      highlights: [
        'Built purely on the Python 3.8+ standard library with zero external pip dependencies.',
        'Reads 4-column Gemini (5h / Wk) and Claude (5h / Wk) quota windows with live reset countdowns.',
        'Encrypts credentials per profile in Credential Manager, macOS Keychain, or Secret Service with headless fallback.',
        'Runs isolated incognito sessions, unified shared sessions, or pinned project sessions concurrently.',
      ],
      pipelineTitle: 'Execution Flow',
      pipelineSubtitle: 'Zero-dependency Python CLI built directly around Antigravity credentials.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Quota Check (Gemini & Claude)',
          detail: 'Reads 5-hour and weekly quota windows across saved accounts with live reset countdowns.',
        },
        {
          step: '02',
          title: 'Auto Selection (agyp next)',
          detail: 'Scores profiles by remaining headroom and filters by --claude or --gemini when specified.',
        },
        {
          step: '03',
          title: 'Profile Isolation Modes',
          detail: 'Runs isolated incognito sessions, unified config sharing, or pinned project directories concurrently.',
        },
      ],
      quickCommand: 'git clone https://github.com/pr4xh4r/agyp && cd agyp && bash install.sh',
      installCommands: [
        {
          os: 'Linux',
          command: 'git clone https://github.com/pr4xh4r/agyp && cd agyp && bash install.sh',
          note: 'Add ~/.local/bin to PATH if needed: export PATH="$HOME/.local/bin:$PATH"',
        },
        {
          os: 'macOS',
          command: 'git clone https://github.com/pr4xh4r/agyp && cd agyp && bash install_mac.sh',
          note: 'Add ~/.local/bin to PATH if needed: export PATH="$HOME/.local/bin:$PATH"',
        },
        {
          os: 'Windows',
          command:
            'git clone https://github.com/pr4xh4r/agyp && cd agyp && powershell -ExecutionPolicy Bypass -File install.ps1',
          note: 'Runs natively in Windows 10/11 PowerShell or CMD (install.bat included).',
        },
      ],
      usageExamples: [
        { cmd: 'agyp', desc: 'Open interactive TUI with 4-column quota windows' },
        { cmd: 'agyp next', desc: 'Auto-select highest-quota profile (--claude / --gemini)' },
        { cmd: 'agyp p2', desc: 'Launch a specific profile directly in isolated mode' },
      ],
      simple: {
        tagline: 'Switch between multiple AI accounts without logging out every time',
        description:
          'If you use more than one Google account for Gemini and Claude coding tools, agyp puts all your accounts in one clean menu, shows how much usage limit each one has left, and lets you open the fullest one automatically.',
        specs: [
          { label: 'Works On', value: 'Windows, Mac & Linux' },
          { label: 'Setup Time', value: 'Under 1 minute' },
          { label: 'Security', value: 'Saved in OS password vault' },
          { label: 'Price', value: 'Free & Open Source' },
        ],
        benefits: [
          'No need to manually sign out and sign back in when one account hits its AI usage limit.',
          'See clearly how much short-term and weekly Gemini and Claude usage remains per account.',
          'Use the quick shortcut (agyp next) to jump straight into whichever account has the most quota left.',
          'Keep work, personal, and project accounts completely separate without messing up your folders.',
        ],
        stepsTitle: '3 Simple Steps',
        stepsSubtitle: 'Install once and switch accounts anytime in seconds.',
        steps: [
          {
            step: '01',
            title: 'Install with one command',
            detail: 'Copy the setup line for your computer below and paste it into your terminal.',
          },
          {
            step: '02',
            title: 'Save your accounts',
            detail: 'Sign in once per profile; agyp stores credentials safely using your system password lock.',
          },
          {
            step: '03',
            title: 'Launch your best account',
            detail: 'Run agyp to browse accounts, or agyp next to pick the account with the most free limit.',
          },
        ],
      },
    },
    {
      id: 'cryptocompanion',
      title: 'CryptoCompanion',
      tagline: 'Read-only crypto portfolio tracker, journal, and alert engine',
      categoryLabel: 'Full-Stack SaaS',
      access: 'private',
      status: 'Private',
      year: '2026',
      cardMeta: 'SaaS · Next.js 16 · Hono',
      cardCommand: 'CCXT + BullMQ sync',
      description:
        'Track spot and derivatives positions across exchanges using read-only API keys, log trades on candlestick charts, and trigger Telegram alerts without trade execution.',
      longDescription:
        'Organized as a Bun + Turborepo monorepo pairing Next.js 16 web and admin apps with a Hono API, PostgreSQL via Drizzle ORM, Redis/BullMQ background workers, CCXT exchange sync, Better Auth, and Grammy Telegram bots.',
      tags: ['Next.js 16', 'TypeScript', 'Hono', 'PostgreSQL + Drizzle', 'Redis + BullMQ', 'CCXT'],
      actionLabel: 'Private',
      specs: [
        { label: 'Web Client', value: 'Next.js 16 + TS' },
        { label: 'API Layer', value: 'Hono + Drizzle ORM' },
        { label: 'Queue & Cache', value: 'Redis + BullMQ' },
        { label: 'Exchange Sync', value: 'CCXT Read-Only' },
      ],
      highlights: [
        'Monorepo workspace isolating web, admin, API, workers, and shared domain packages.',
        'Read-only exchange syncing via CCXT queued across resilient BullMQ workers.',
        'Interactive candlestick charts, trade journal tagging, and automated Telegram alerts via Grammy.',
        'Strictly non-custodial design requiring zero withdrawal or trade execution permissions.',
      ],
      pipelineTitle: 'Sync & Alert Pipeline',
      pipelineSubtitle: 'Queued non-custodial polling and real-time notification routing.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Read-Only Exchange Sync',
          detail: 'BullMQ workers poll exchange balances and fill histories cleanly using scoped read keys.',
        },
        {
          step: '02',
          title: 'Journal & Chart Analytics',
          detail: 'Trades persist into PostgreSQL via Drizzle and plot entry/exit markers on candlestick views.',
        },
        {
          step: '03',
          title: 'Telegram Price Alerts',
          detail: 'Rule evaluator triggers instant Telegram notifications through Grammy workers.',
        },
      ],
      simple: {
        tagline: 'Keep track of crypto trades, journals, and price alerts safely in one place',
        description:
          'Connect your exchange accounts with view-only keys so CryptoCompanion can organize your holdings, track past trades on clean charts, and ping you on Telegram when target prices hit.',
        specs: [
          { label: 'Access Mode', value: 'View-only (Safe)' },
          { label: 'Core Tools', value: 'Tracker, Journal & Alerts' },
          { label: 'Notifications', value: 'Instant Telegram pings' },
          { label: 'Status', value: 'Private Beta' },
        ],
        benefits: [
          'Zero risk to funds: exchange keys never allow withdrawals or placing trades.',
          'Review every past buy and sell directly on interactive charts alongside your notes.',
          'Set custom price or portfolio alerts delivered straight to your Telegram chat.',
          'Track multiple exchange accounts inside one unified dashboard.',
        ],
        stepsTitle: '3 Simple Steps',
        stepsSubtitle: 'Safe monitoring without giving away trade permissions.',
        steps: [
          {
            step: '01',
            title: 'Add view-only keys',
            detail: 'Generate read-only API credentials on your exchange and paste them into CryptoCompanion.',
          },
          {
            step: '02',
            title: 'Browse holdings & notes',
            detail: 'See balances updated automatically and attach personal trade notes to your entries.',
          },
          {
            step: '03',
            title: 'Receive instant alerts',
            detail: 'Get timely Telegram messages whenever market conditions match your rules.',
          },
        ],
        ctaHint: 'Currently private. Reach out via Contact if you would like a walkthrough or technical demo.',
      },
    },
    {
      id: 'filo',
      title: 'Filo (BETA)',
      tagline: 'Zero-server encrypted vault on Telegram MTProto',
      categoryLabel: 'Encrypted Vault',
      access: 'public',
      status: 'Public Release',
      year: '2026',
      cardMeta: 'App · AES-256-GCM · TDLib',
      cardCommand: '127.0.0.1 range stream',
      description:
        'Encrypt files locally with AES-256-GCM and stream audio or video directly through an in-app localhost proxy while storing encrypted chunks in your own Telegram account.',
      longDescription:
        'Built with Flutter, Riverpod, and local encrypted SQLite. Encrypts files on device with chunked AES-256-GCM and Argon2id key derivation wrapped in OS keystore storage, plus a local 127.0.0.1 proxy for seekable media playback.',
      tags: ['Flutter', 'TDLib', 'AES-256-GCM', 'Argon2id'],
      github: 'https://github.com/pr4xh4r/filo-public/releases',
      actionLabel: 'Releases',
      specs: [
        { label: 'Client Stack', value: 'Flutter + TDLib' },
        { label: 'Encryption', value: 'AES-256-GCM + Argon2id' },
        { label: 'Streaming', value: '127.0.0.1 Range Proxy' },
        { label: 'Backend', value: 'None (Own Telegram)' },
      ],
      highlights: [
        'Encrypts files in fixed chunks on device using AES-256-GCM with keys derived via Argon2id.',
        'Wraps master keys inside iOS Keychain, Android Keystore, or desktop OS secret storage.',
        'Decodes HTTP byte ranges through a local 127.0.0.1 proxy so video seeks without plaintext temp files.',
        'Rebuilds the encrypted vault index cleanly across fresh devices without third-party servers.',
      ],
      pipelineTitle: 'Zero-Knowledge Stream Path',
      pipelineSubtitle: 'All encryption and range decryption stay strictly on your device.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Local Key Derivation',
          detail: 'Passphrase runs through Argon2id and unlocks master key wrapped in OS Keychain/Keystore.',
        },
        {
          step: '02',
          title: 'Chunked AES-256-GCM',
          detail: 'Files split into authenticated cipher chunks before leaving the device over Telegram MTProto.',
        },
        {
          step: '03',
          title: '127.0.0.1 Seekable Proxy',
          detail: 'Player requests HTTP byte ranges locally; proxy decrypts only needed chunks in memory.',
        },
      ],
      simple: {
        tagline: 'Private encrypted vault for your photos, videos, and files using your own Telegram',
        description:
          'Filo lets you store unlimited large photos, videos, and documents privately in your own Telegram account. Every file is locked with your password on your phone before upload so nobody else can see it, and videos play directly inside the app.',
        specs: [
          { label: 'Works On', value: 'iPhone, Android & Linux' },
          { label: 'Storage Cost', value: 'Free (Your own Telegram)' },
          { label: 'Privacy', value: 'Locked by your password only' },
          { label: 'Video Playback', value: 'Stream & skip immediately' },
        ],
        benefits: [
          'Back up big photos and HD videos without paying monthly cloud storage fees.',
          'Files are locked before leaving your phone, so neither Telegram nor anyone else can open them.',
          'Watch locked videos and listen to audio straight inside Filo without waiting for a full download.',
          'Move to a new phone anytime: log in with Telegram and your password to see all your files again.',
        ],
        stepsTitle: 'How Filo Works',
        stepsSubtitle: 'Simple private storage with zero third-party cloud accounts.',
        steps: [
          {
            step: '01',
            title: 'Set your lock password',
            detail: 'Choose a private password when you open Filo. Only this password can unlock your vault.',
          },
          {
            step: '02',
            title: 'Upload photos, videos, or files',
            detail: 'Filo locks everything right on your phone and saves it safely into your Telegram account.',
          },
          {
            step: '03',
            title: 'Open & stream anywhere',
            detail: 'Play stored videos or unlock files from any phone or computer where you sign in.',
          },
        ],
        ctaHint: 'Download the latest Android APK, iOS, or Linux desktop build directly from Releases.',
      },
    },
    {
      id: 'wagr',
      title: 'Wagr',
      tagline: 'Real-time 1v1 multiplayer games platform inside Telegram',
      categoryLabel: 'Multiplayer Mini App',
      access: 'private',
      status: 'Private',
      year: '2026',
      cardMeta: 'Mini App · React 19 · Socket.IO',
      cardCommand: '7 live 1v1 game modes',
      description:
        'Challenge players inside a Telegram Mini App across Chess, Ludo, Connect Four, Tic Tac Toe, Rock Paper Scissors, Coin Flip, and Dice Duel with server-checked moves.',
      longDescription:
        'React 19 + TypeScript client paired with a Node.js + Socket.IO server backed by Redis pub/sub adapter and MongoDB. Enforces authoritative game state, matchmaking, Telegram initData verification, and Star settlement behind Caddy.',
      tags: ['React 19', 'TypeScript', 'Node.js', 'Socket.IO', 'Redis', 'MongoDB'],
      actionLabel: 'Private',
      specs: [
        { label: 'Frontend', value: 'React 19 + TypeScript' },
        { label: 'Realtime', value: 'Node.js + Socket.IO' },
        { label: 'Scaling', value: 'Redis Adapter + MongoDB' },
        { label: 'Auth', value: 'Telegram initData' },
      ],
      highlights: [
        'Server-authoritative rule engines validating Chess (chess.js), Ludo, and board moves to block tampering.',
        'Horizontal multi-instance Socket.IO fan-out via @socket.io/redis-adapter with per-user rate limits.',
        'Cryptographic Telegram Mini App initData authentication and Star invoice settlement.',
        'Supports instant room invite links inside any Telegram group or DM.',
      ],
      pipelineTitle: 'Match & Auth Flow',
      pipelineSubtitle: 'Server-verified multiplayer state without native app installs.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Verified Telegram Launch',
          detail: 'Validates signed Telegram WebApp initData payloads before issuing a session token.',
        },
        {
          step: '02',
          title: 'Low-Latency Room Sync',
          detail: 'Socket.IO rooms broadcast move updates across workers backed by Redis pub/sub.',
        },
        {
          step: '03',
          title: 'Authoritative Settlement',
          detail: 'Backend verifies winning state and logs match outcomes cleanly to MongoDB.',
        },
      ],
      simple: {
        tagline: 'Play live 1v1 board and arcade games with friends right inside Telegram',
        description:
          'Wagr brings seven classic head-to-head games including Chess, Ludo, and Connect Four straight into Telegram chats with zero extra downloads and fair, server-checked rules.',
        specs: [
          { label: 'Runs Inside', value: 'Telegram App' },
          { label: 'Game Modes', value: '7 classic 1v1 games' },
          { label: 'Downloads', value: 'None required' },
          { label: 'Status', value: 'Private Build' },
        ],
        benefits: [
          'Jump straight into a match from a Telegram chat invite link without installing anything.',
          'Includes Chess, Ludo, Connect Four, Tic Tac Toe, Rock Paper Scissors, Coin Flip, and Dice.',
          'Every move is verified by the game server so nobody can cheat mid-match.',
          'Fast live turns keep desktop and mobile friends synced seamlessly.',
        ],
        stepsTitle: '3 Simple Steps',
        stepsSubtitle: 'Invite a friend and play live inside any chat.',
        steps: [
          {
            step: '01',
            title: 'Open inside Telegram',
            detail: 'Tap the game bot link directly in your Telegram chat without installing a separate app.',
          },
          {
            step: '02',
            title: 'Pick any of 7 games',
            detail: 'Choose Chess, Ludo, Connect Four, or quick luck duels and send the invite.',
          },
          {
            step: '03',
            title: 'Play live head-to-head',
            detail: 'Make turns in real time with instant sync and fair win detection.',
          },
        ],
        ctaHint: 'Private repository. Contact @pr4xh4r if you would like to test a live match.',
      },
    },
  ] as Project[],

  hardware: [
    {
      id: 'hw-krishimitra',
      title: 'Krishi Mitra',
      tagline: 'Autonomous crop disease scouting and targeted spray rover',
      category: 'Farm Rover',
      status: 'Open Source',
      cardMeta: 'Rover · Blender CAD · NIR + LiDAR',
      cardCommand: 'Disease map + spot spray',
      description:
        'A 30 x 40 cm rover built for Smart India Hackathon (Team Vivant) combining RGB vision, NIR spectroscopy, and LiDAR to spot wheat rust and spray only affected crops.',
      longDescription:
        'Modeled custom 30 x 40 cm chassis geometry in Blender and integrated optical imaging, Near-Infrared vegetation indexing, and LiDAR ranging to map row infections and actuate precision spot spraying.',
      tags: ['Blender CAD', 'NIR + LiDAR', 'Computer Vision', 'Sprayer Arm'],
      logUrl: 'https://github.com/pr4xh4r/Krishi-Mitra',
      actionLabel: 'GitHub',
      specs: [
        { label: 'Footprint', value: '30 x 40 cm CAD Rover' },
        { label: 'Sensors', value: 'Camera + NIR + LiDAR' },
        { label: 'Vision Task', value: 'Wheat rust & leaf scan' },
        { label: 'Actuation', value: 'Targeted Spot Sprayer' },
      ],
      highlights: [
        'Custom 30 x 40 cm rover chassis designed in Blender to navigate narrow agricultural rows.',
        'Pairs standard leaf imaging with Near-Infrared (NIR) plant stress readings to detect disease early.',
        'Logs infected coordinates onto field maps so farmers skip manual full-row passes.',
        'Fires the sprayer nozzle selectively on infected plants to slash chemical pesticide waste.',
      ],
      pipelineTitle: 'Rover Sensing & Spray Loop',
      pipelineSubtitle: 'Field navigation paired with real-time leaf health verification.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Row Navigation (LiDAR)',
          detail: 'LiDAR distance sweeping keeps the 30 x 40 cm chassis centered cleanly between crop lanes.',
        },
        {
          step: '02',
          title: 'Stress & Disease Vision',
          detail: 'Camera and NIR sensor identify early leaf anomalies such as wheat rust spots.',
        },
        {
          step: '03',
          title: 'Targeted Spot Spray',
          detail: 'Solenoid sprayer triggers briefly over confirmed sick plants while skipping healthy crops.',
        },
      ],
      simple: {
        tagline: 'Smart farm rover that finds sick plants and sprays only where needed',
        description:
          'Built for Smart India Hackathon (Team Vivant), Krishi Mitra rolls safely between farm crop rows, checks leaves for infections like wheat rust, and sprays treatment onto sick plants alone instead of wasting chemicals across the whole field.',
        specs: [
          { label: 'Size', value: 'Compact 30 x 40 cm rover' },
          { label: 'Main Goal', value: 'Detect sick leaves early' },
          { label: 'Chemical Saving', value: 'Sprays infected crops only' },
          { label: 'Competition', value: 'Smart India Hackathon' },
        ],
        benefits: [
          'Cuts fertilizer and pesticide waste by spraying sick plants individually.',
          'Detects leaf problems early using plant-health light sensors before damage spreads.',
          'Builds a simple health map showing farmers exactly which areas need care.',
          'Compact wheelbase fits naturally between crop rows without crushing stalks.',
        ],
        stepsTitle: '3 Simple Steps',
        stepsSubtitle: 'Automated crop scouting without heavy farm machinery.',
        steps: [
          {
            step: '01',
            title: 'Drives between rows',
            detail: 'Distance sensors guide the rover straight along plant lanes cleanly.',
          },
          {
            step: '02',
            title: 'Scans leaves live',
            detail: 'Cameras inspect plants as it rolls past and spot rust or disease early.',
          },
          {
            step: '03',
            title: 'Treats only sick spots',
            detail: 'Turns on the sprayer briefly right over affected plants and logs the zone.',
          },
        ],
      },
    },
    {
      id: 'hw-emo',
      title: 'EMO',
      tagline: '100% offline Raspberry Pi 4 classroom & desk robot',
      category: 'Offline Pi 4 Robot',
      status: 'Open Source',
      cardMeta: 'Pi 4 · TinyLlama · Vosk + OpenCV',
      cardCommand: 'Offline PDF voice QA',
      description:
        'A Raspberry Pi 4 teaching robot that works without Wi-Fi. Say "EMO" to ask textbook PDF questions via TinyLlama and Vosk, recognize faces, avoid walls, and drive an LCD eye display.',
      longDescription:
        'Combines local TinyLlama inference backed by ChromaDB vector embeddings, offline Vosk speech recognition, OpenCV face tracking, ultrasonic rangefinders, ST7565 128x64 animated eyes, and optional Telegram command control.',
      tags: ['Raspberry Pi 4', 'TinyLlama + ChromaDB', 'Vosk', 'OpenCV', 'ST7565 LCD'],
      logUrl: 'https://github.com/pr4xh4r/emo',
      actionLabel: 'GitHub',
      specs: [
        { label: 'Compute', value: 'Raspberry Pi 4' },
        { label: 'Local LLM', value: 'TinyLlama + ChromaDB' },
        { label: 'Voice & Vision', value: 'Vosk STT + OpenCV' },
        { label: 'Hardware IO', value: 'ST7565 LCD + Ultrasonic' },
      ],
      highlights: [
        'Runs local wake-word, speech-to-text (Vosk), and TinyLlama RAG over textbooks with zero Wi-Fi.',
        'Indexes student PDF books inside ChromaDB for accurate offline curriculum Q&A.',
        'Enrolls and greets recognized student faces via OpenCV camera capture.',
        'Expresses mood and listening states smoothly on a 128x64 ST7565 monochrome LCD.',
      ],
      pipelineTitle: 'Offline Edge AI Pipeline',
      pipelineSubtitle: 'All voice, document search, and face tracking execute directly on the Pi 4.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Vosk Offline Speech',
          detail: 'Mic stream detects the "EMO" wake word and converts spoken questions offline.',
        },
        {
          step: '02',
          title: 'ChromaDB + TinyLlama RAG',
          detail: 'Matches relevant textbook chunks from PDF embeddings and answers locally on Pi 4.',
        },
        {
          step: '03',
          title: 'Face & Ultrasonic Loops',
          detail: 'Animates eye reactions on the 128x64 LCD while preventing desk edge drops or bumps.',
        },
      ],
      simple: {
        tagline: 'Voice-activated study robot that teaches from your textbooks without internet',
        description:
          'Built on a Raspberry Pi 4 with an animated pixel eye screen, EMO works completely offline. Say "EMO" to ask questions straight out of saved PDF textbooks, have it recognize your face, and watch it move without bumping into walls.',
        specs: [
          { label: 'Internet Needed', value: 'None (Works 100% offline)' },
          { label: 'Study Helper', value: 'Answers from textbook PDFs' },
          { label: 'Display', value: 'Animated robot eyes screen' },
          { label: 'Controls', value: 'Voice + Telegram bot' },
        ],
        benefits: [
          'Works anywhere in rural or offline classrooms with zero Wi-Fi or cloud subscriptions.',
          'Reads and remembers school PDFs locally so answers stay tied to real study material.',
          'Recognizes familiar faces on camera and shows friendly animated eye expressions.',
          'Uses distance sensors to stop safely before hitting walls or table edges.',
        ],
        stepsTitle: 'How EMO Helps',
        stepsSubtitle: 'Hands-free voice study buddy built from affordable hardware.',
        steps: [
          {
            step: '01',
            title: 'Call "EMO" aloud',
            detail: 'Ask a study question out loud using your voice with no phone or typing needed.',
          },
          {
            step: '02',
            title: 'Searches textbook PDFs',
            detail: 'Looks up answers directly inside pre-loaded books right on its memory card.',
          },
          {
            step: '03',
            title: 'Responds cleanly',
            detail: 'Replies out loud while blinking friendly robot eyes on the front LCD display.',
          },
        ],
      },
    },
    {
      id: 'hw-smartcar',
      title: 'SmartCar',
      tagline: 'Autonomous Pi 3 vision car with PID lane control & multi-remote drive',
      category: 'Pi 3 Robot Car',
      status: 'Open Source',
      cardMeta: 'Pi 3 · OpenCV + PID · MQTT',
      cardCommand: 'Autonomous + web drive',
      description:
        'A 4-wheel Raspberry Pi 3 car driven by L298N motor boards and a Pi Camera that tracks lanes with PID, halts at red lights or obstacles, parks on green markers, and supports web/Telegram/MQTT control.',
      longDescription:
        'Integrates an OpenCV vision pipeline for lane centroid tracking + HSV color classification (red stop lights, green park zones), continuous ultrasonic braking, and a trio of manual remote stacks (local Flask hotspot UI, Telegram commands, and MQTT telemetry).',
      tags: ['Raspberry Pi 3', 'OpenCV + PID', 'L298N', 'Flask + SocketIO', 'MQTT'],
      logUrl: 'https://github.com/pr4xh4r/SmartCar',
      actionLabel: 'GitHub',
      specs: [
        { label: 'Controller', value: 'Raspberry Pi 3 + Cam' },
        { label: 'Navigation', value: 'OpenCV Line + PID' },
        { label: 'Motor Drive', value: 'L298N Dual H-Bridge' },
        { label: 'Remote Apps', value: 'Flask, Telegram, MQTT' },
      ],
      highlights: [
        'Smooth closed-loop PID steering keeps wheels centered across tight black tape curves.',
        'Color classifier halts automatically on red traffic signals and triggers auto-parking on green zones.',
        'Hardware obstacle distance guard overrides throttle cleanly before collision.',
        'Switch seamlessly between autonomous driving and manual control via hotspot web UI, Telegram, or MQTT.',
      ],
      pipelineTitle: 'Autonomous & Remote Pipeline',
      pipelineSubtitle: 'Real-time Pi Camera vision loop paired with manual override channels.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Vision + PID Steering',
          detail: 'Computes track center offset every frame and adjusts left/right L298N PWM speeds.',
        },
        {
          step: '02',
          title: 'Traffic & Obstacle Safety',
          detail: 'Halts motors cleanly whenever red LEDs, green markers, or close obstacles appear.',
        },
        {
          step: '03',
          title: '3 Remote Interfaces',
          detail: 'Streamlines drive commands from local Flask hotspot pages, Telegram, or MQTT.',
        },
      ],
      simple: {
        tagline: 'Self-driving mini car that follows tracks, obeys lights, and steers from your phone',
        description:
          'SmartCar uses a mini camera and ultrasonic sensor to follow painted tracks smoothly, stop cleanly at red lights and obstacles, park itself on green spots, or switch to manual driving right from a phone browser.',
        specs: [
          { label: 'Drive Modes', value: 'Self-driving & Manual' },
          { label: 'Traffic Logic', value: 'Red stop, green auto-park' },
          { label: 'Crash Guard', value: 'Auto-brakes before walls' },
          { label: 'Remote App', value: 'Phone Wi-Fi or Telegram' },
        ],
        benefits: [
          'Stays centered smoothly around curves using continuous camera feedback.',
          'Automatically stops at red traffic lights and slows down safely before obstacles.',
          'Steers into designated green parking spots autonomously.',
          'Lets anyone take manual wheel control instantly from a simple phone browser.',
        ],
        stepsTitle: '3 Ways It Drives',
        stepsSubtitle: 'Autonomous road testbed ready for live demos.',
        steps: [
          {
            step: '01',
            title: 'Follows roads smoothly',
            detail: 'Front camera watches black track lines and steers cleanly around turns.',
          },
          {
            step: '02',
            title: 'Watches signs & walls',
            detail: 'Brakes automatically if something blocks the path or a red light turns on.',
          },
          {
            step: '03',
            title: 'Phone remote anytime',
            detail: 'Connect directly over its built-in Wi-Fi hotspot or Telegram to drive manually.',
          },
        ],
      },
    },
    {
      id: 'hw-smartpark',
      title: 'SmartPark AI',
      tagline: 'Dual-sensor parking lot monitor combining YOLOv8 and bay ultrasonics',
      category: 'Parking Prototype',
      status: 'Open Source',
      cardMeta: 'YOLOv8 + Arduino · HC-SR04',
      cardCommand: 'Socket.IO live bay map',
      description:
        'A scale smart parking prototype blending an Arduino Uno with per-bay HC-SR04 sensors, an overhead Pi Camera running YOLOv8 + OpenCV OCR, a 128x64 SPI LCD, LEDs, and Socket.IO updates.',
      longDescription:
        'Cross-checks ultrasonic range state from Arduino bay sensors against overhead Raspberry Pi YOLOv8 detections to eliminate false empties, drives live gate indicators and SPI LCD counts, and pushes updates over Socket.IO.',
      tags: ['YOLOv8', 'Raspberry Pi + Arduino', 'HC-SR04', 'OpenCV + OCR', 'Socket.IO'],
      logUrl: 'https://github.com/pr4xh4r/SmartParkAI',
      actionLabel: 'GitHub',
      specs: [
        { label: 'Vision Stack', value: 'YOLOv8 + OpenCV OCR' },
        { label: 'Bay Sensors', value: 'Arduino Uno + HC-SR04' },
        { label: 'Gate Hardware', value: '128x64 SPI LCD + LEDs' },
        { label: 'Live Feed', value: 'Flask + Socket.IO' },
      ],
      highlights: [
        'Dual-verifies every parking slot with both ultrasonic distance pulses and overhead YOLOv8 detections.',
        'Updates a 128x64 entrance SPI LCD, per-bay status LEDs, and buzzer alerts instantaneously.',
        'Supports OpenCV OCR badge/plate checks inside the camera monitoring feed.',
        'Streams bay occupancy changes cleanly in real time to web dashboards via Socket.IO.',
      ],
      pipelineTitle: 'Sensor Fusion Pipeline',
      pipelineSubtitle: 'Reliable occupancy verification without single-sensor blind spots.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Bay Ultrasonic Ranging',
          detail: 'Arduino Uno polls each HC-SR04 stall sensor and updates bay LEDs immediately.',
        },
        {
          step: '02',
          title: 'Overhead YOLOv8 + OCR',
          detail: 'Pi Camera cross-validates car presence across lanes to reject toy/shadow false reads.',
        },
        {
          step: '03',
          title: 'LCD & Live Dashboard',
          detail: 'Updates entrance counter LCD and pushes occupied/free events via Socket.IO.',
        },
      ],
      simple: {
        tagline: 'Smart parking lot model that double-checks every bay with cameras and sensors',
        description:
          'SmartPark AI tracks open parking spots automatically using both an overhead camera and distance sensors at every slot, updating a gate screen, stall indicator lights, and a live web dashboard in real time.',
        specs: [
          { label: 'Accuracy', value: 'Camera + bay sensors' },
          { label: 'Gate Sign', value: 'Live screen & lights' },
          { label: 'Dashboard', value: 'Updates live per second' },
          { label: 'Hardware', value: 'Raspberry Pi + Arduino' },
        ],
        benefits: [
          'Never miscounts an empty slot: checks every bay with both overhead video and ultrasonic sound.',
          'Shows open bay count cleanly on a front entrance screen so drivers know before turning in.',
          'Lights green or red LEDs above individual spaces plus alerts if the lot is full.',
          'Streams live empty/full changes straight to a browser status map.',
        ],
        stepsTitle: '3 Simple Steps',
        stepsSubtitle: 'Reliable parking spot tracking from entry gate to live dashboard.',
        steps: [
          {
            step: '01',
            title: 'Sensors detect arrival',
            detail: 'As a car pulls into a bay, the distance sensor flips that bay LED cleanly.',
          },
          {
            step: '02',
            title: 'Camera double-checks',
            detail: 'Overhead camera confirms it is actually a parked car so stray shadows do not fool it.',
          },
          {
            step: '03',
            title: 'Screen & web update',
            detail: 'Gate display and live map refresh immediately with exact open slot counts.',
          },
        ],
      },
    },
  ] as HardwareItem[],
};
