import type { AdditionalRepo, ExperienceItem, ShowcaseMediaItem, SkillGroup } from '../types/portfolio';

export const PROFILE = {
  fullName: 'Adilkhan Kaldybekov',
  handle: 'ravonek',
  githubUrl: 'https://github.com/ravonek',
  linkedinUrl: 'https://www.linkedin.com/in/adilkhan-kaldybekov-3a3215307',
  linkedinLabel: 'linkedin.com/in/adilkhan-kaldybekov',
  telegramHandle: '@ravonek',
  telegramUrl: 'https://t.me/ravonek',
  email: 'adilhankaldybekov15@gmail.com',
  portraitImage: '/images/adilkhan-portrait.jpg',
  avatarImage: '/images/adilkhan-avatar.jpg',
  portraitAlt: 'Adilkhan Kaldybekov wearing AVC Group industrial safety gear on site',
  location: 'Kazakhstan | Germany',
  university: 'Kazakh-British Technical University (KBTU)',
  program: 'Robotics and Mechatronics',
  academicStatus: 'Third-Year Undergraduate Student',
  roleTitle: 'AI Implementation Specialist',
  company: 'AVC Group',
  heroHeadline: 'Building Intelligent Robotic Systems.',
  heroSubheading: 'Robotics & Mechatronics Student | AI & Robotics Developer',
  heroDescription:
    'Exploring autonomous systems through robotics, artificial intelligence, computer vision, reinforcement learning, and physics-based simulation.',
  positioningStatement:
    'I am a robotics and AI engineer developing intelligent robotic systems, combining simulation, perception, motion planning, control, and practical hardware.',
  engineeringMotto: 'Simulation first · evidence before claims · safety before motion',
};

export interface HeroShowcaseSlide {
  id: string;
  index: string;
  label: string;
  shortTab: string;
  projectSlug: string;
  caption: string;
  mediaTag: string;
  image: string;
  alt: string;
  telemetry: Array<{ key: string; val: string }>;
}

export const HERO_SLIDES: HeroShowcaseSlide[] = [
  {
    id: 'lexium-sim',
    index: '01',
    label: 'Lexium Agro · Isaac Sim',
    shortTab: 'Lexium Sim',
    projectSlug: 'lexium-agro',
    caption: 'Stage 6 multi-tomato sorting simulation scene in NVIDIA Isaac Sim (5 detected, 5 sorted in one recorded run).',
    mediaTag: 'Simulation · Isaac Sim',
    image: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/evidence/screenshots/stage6_final_sorted.png',
    alt: 'Lexium Agro Stage 6 simulated multi-tomato sorting scene in NVIDIA Isaac Sim',
    telemetry: [
      { key: 'PLATFORM', val: '6-DOF + 8W Omni' },
      { key: 'END EFFECTOR', val: '4-Finger Adaptive' },
      { key: 'EVIDENCE', val: 'Sim Scene (5/5)' },
    ],
  },
  {
    id: 'lexium-hardware',
    index: '02',
    label: 'Lexium Agro · Hardware',
    shortTab: 'Lexium HW',
    projectSlug: 'lexium-agro',
    caption: 'Assembled Schneider Electric Lexium Cobot mounted upright on an 8-wheel omnidirectional aluminium base.',
    mediaTag: 'Physical Prototype · Assembled',
    image: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/upright_robot_mobile_base.jpeg',
    alt: 'Physical Schneider Electric Lexium Cobot mounted upright on an eight-wheel omnidirectional mobile base',
    telemetry: [
      { key: 'CHASSIS', val: '8-Wheel Omni' },
      { key: 'SAFETY GATE', val: 'Motion Disabled' },
      { key: 'OFFLINE CI', val: '30/30 Passing' },
    ],
  },
  {
    id: 'ugv-twin',
    index: '03',
    label: 'UGV + RoArm · Digital Twin',
    shortTab: 'UGV + RoArm',
    projectSlug: 'ugv-rover',
    caption: '4-wheel UGV rover with 4-DOF RoArm M2-S inside Isaac Sim bridged to ROS 2 Humble & Nav2 via OmniGraph.',
    mediaTag: 'Digital Twin · ROS 2 Humble',
    image: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/isaac-sim-scene.jpeg',
    alt: 'UGV Rover and RoArm M2-S inside NVIDIA Isaac Sim maze arena',
    telemetry: [
      { key: 'STACK', val: 'ROS 2 · Nav2' },
      { key: 'BRIDGE', val: 'OmniGraph TF' },
      { key: 'TASK', val: 'Color Pick/Place' },
    ],
  },
  {
    id: 'quadruped-real',
    index: '04',
    label: '12-DOF Quadruped · Hardware',
    shortTab: 'Quadruped',
    projectSlug: 'quadruped-spider',
    caption: 'Physical 12-DOF biomimetic quadruped powered by Raspberry Pi Pico W MicroPython firmware and validated in Isaac Sim.',
    mediaTag: 'Physical Robot · 12-DOF',
    image: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/assets/images/spider_robot_real.jpg',
    alt: 'Completed 12-DOF quadruped spider robot prototype on workbench',
    telemetry: [
      { key: 'ACTUATION', val: '12× PWM (50 Hz)' },
      { key: 'MCU', val: 'RPi Pico W' },
      { key: 'GAIT', val: 'Interpolated Trot' },
    ],
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a third-year undergraduate studying Robotics and Mechatronics at Kazakh-British Technical University (KBTU), focusing on autonomous robotic systems that combine physics-based simulation, computer vision, reinforcement learning, and practical hardware control.',
  'My engineering work centers on closing the gap between virtual simulation and real robotic platforms. Across mobile manipulators, autonomous ground rovers, legged robots, and embedded sensor loops, I build modular ROS 2 workspaces, NVIDIA Isaac Sim digital twins, and disciplined software architectures where offline tests and safety boundaries come before physical motion.',
  'Alongside my university studies and KBTU robotics research, I work as an AI Implementation Specialist at AVC Group. My goal is to engineer dependable, evidence-driven robotics and AI systems that transition cleanly from controlled simulation experiments to real-world operation.',
];

export const ABOUT_FACTS = [
  {
    label: 'Education',
    value: 'KBTU — Robotics & Mechatronics',
    sublabel: 'Third-year undergraduate student',
  },
  {
    label: 'Industry Role',
    value: 'AI Implementation Specialist',
    sublabel: 'AVC Group',
  },
  {
    label: 'Core Domains',
    value: 'Simulation, Perception & Control',
    sublabel: 'ROS 2 · NVIDIA Isaac Sim · PyTorch',
  },
  {
    label: 'Open Source',
    value: 'github.com/ravonek',
    sublabel: '15 public repositories',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Systems, robotics middleware, embedded firmware, and reproducible tooling',
    icon: 'code',
    skills: ['Python', 'C / C++', 'MicroPython', 'Bash / Shell', 'SQLite', 'LaTeX', 'GDScript'],
  },
  {
    id: 'robotics',
    title: 'Robotics',
    subtitle: 'Middleware, navigation stacks, kinematic modeling, and digital-twin integration',
    icon: 'bot',
    skills: [
      'ROS 2 (Humble & Jazzy)',
      'Nav2 & AMCL',
      'Robot Kinematics',
      'Motion & Grasp Planning',
      'URDF / Xacro / USD',
      'Digital Twins',
      'TF2 & Odometry Sync',
      'RViz2',
    ],
  },
  {
    id: 'simulation',
    title: 'Simulation & CAD',
    subtitle: 'Physics-accurate virtual environments, contact modeling, and mechanical assets',
    icon: 'box',
    skills: [
      'NVIDIA Isaac Sim',
      'NVIDIA Isaac Lab',
      'PhysX Contact Dynamics',
      'OmniGraph ROS 2 Bridges',
      'Autodesk Fusion 360',
      'Gazebo',
      'STEP / STL Asset Pipelines',
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    subtitle: 'Perception models, reinforcement learning workflows, and disciplined evaluation',
    icon: 'brain',
    skills: [
      'PyTorch',
      'Reinforcement Learning',
      'PPO',
      'Computer Vision',
      'YOLO11 / Ultralytics',
      'RGB-D & OpenCV Pipelines',
      'Controlled Experimentation',
      'Speech & LLM Orchestration',
    ],
  },
  {
    id: 'automation',
    title: 'Automation & Embedded',
    subtitle: 'Industrial control foundations, microcontrollers, sensors, and fail-closed software',
    icon: 'cpu',
    skills: [
      'PLC Programming',
      'Industrial Control Systems',
      'Raspberry Pi 5 & Pico W',
      'Arduino Uno',
      'USB Serial Protocols',
      'PWM Servo Control',
      'HC-SR04 & USB Camera I/O',
      'GitHub Actions CI & pytest',
    ],
  },
];

export const ROBOTICS_SHOWCASE_ITEMS: ShowcaseMediaItem[] = [
  {
    id: 'lexium-isaac-sim-video',
    projectSlug: 'lexium-agro',
    projectTitle: 'Lexium Agro',
    group: 'Lexium Agro',
    kind: 'video',
    title: 'Isaac Sim — Scripted Manipulation Scene (2×)',
    caption: 'Recorded NVIDIA Isaac Sim manipulation sequence showing arm approach, adaptive grasping, and transfer.',
    tag: 'Simulation',
    src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/videos/Isaac_Sim_2x.mp4',
    poster: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/evidence/screenshots/stage6_final_sorted.png',
    sizeNote: '1.7 MB · On-demand',
    evidenceNote: 'Simulation footage — not autonomous field harvesting evidence.',
  },
  {
    id: 'lexium-mobile-base-photo',
    projectSlug: 'lexium-agro',
    projectTitle: 'Lexium Agro',
    group: 'Lexium Agro',
    kind: 'image',
    title: 'Physical Mobile Manipulator Prototype',
    caption: '6-axis Schneider Electric Lexium Cobot mounted upright on an 8-wheel omnidirectional aluminium-profile mobile base.',
    tag: 'Physical Hardware',
    src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/upright_robot_mobile_base.jpeg',
  },
  {
    id: 'lexium-gripper-photo',
    projectSlug: 'lexium-agro',
    projectTitle: 'Lexium Agro',
    group: 'Lexium Agro',
    kind: 'image',
    title: 'Four-Finger Adaptive End Effector',
    caption: 'Physical four-finger adaptive gripper integrated onto the Lexium Cobot wrist flange.',
    tag: 'Physical Hardware',
    src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/real_lexium_gripper.jpeg',
  },
  {
    id: 'lexium-isaac-lab-video',
    projectSlug: 'lexium-agro',
    projectTitle: 'Lexium Agro',
    group: 'Lexium Agro',
    kind: 'video',
    title: 'Isaac Lab — Application Recording (2×)',
    caption: 'Experimental NVIDIA Isaac Lab environment recording for manipulation workflow exploration.',
    tag: 'Experimental',
    src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/videos/Isaac_Lab_2x.mp4',
    poster: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/sim_display_workstation.jpeg',
    sizeNote: '1.1 MB · On-demand',
    evidenceNote: 'Experimental environment recording — not claimed as a trained RL policy checkpoint.',
  },
  {
    id: 'ugv-isaac-scene',
    projectSlug: 'ugv-rover',
    projectTitle: 'UGV + Manipulator Rover',
    group: 'UGV Rover',
    kind: 'image',
    title: 'UGV Rover & RoArm M2-S Digital Twin',
    caption: '4-wheel rover and 4-DOF RoArm M2-S inside the NVIDIA Isaac Sim navigation maze with target cube.',
    tag: 'Isaac Sim',
    src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/isaac-sim-scene.jpeg',
  },
  {
    id: 'ugv-rviz-nav2',
    projectSlug: 'ugv-rover',
    projectTitle: 'UGV + Manipulator Rover',
    group: 'UGV Rover',
    kind: 'image',
    title: 'RViz2 & Nav2 Localization View',
    caption: 'Occupancy grid map, AMCL localization, LaserScan topics, and autonomous goal routing in ROS 2 Humble.',
    tag: 'ROS 2 / Nav2',
    src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/rviz-nav2-map.jpeg',
  },
  {
    id: 'ugv-demo-video',
    projectSlug: 'ugv-rover',
    projectTitle: 'UGV + Manipulator Rover',
    group: 'UGV Rover',
    kind: 'video',
    title: 'UGV Autonomous Navigation Demo Overview',
    caption: 'Recorded 12.3-second overview clip from the ugvrover-project repository.',
    tag: 'Demo Video',
    src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/videos/demo-overview.mp4',
    poster: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/omnigraph-control.jpeg',
    sizeNote: '4.6 MB · On-demand',
    evidenceNote: 'Project demonstration video from docs/assets/videos/demo-overview.mp4.',
  },
  {
    id: 'spider-real-hardware',
    projectSlug: 'quadruped-spider',
    projectTitle: '12-DOF Quadruped Spider Robot',
    group: 'Quadruped Spider',
    kind: 'image',
    title: 'Completed 12-DOF Quadruped Hardware',
    caption: 'Assembled 4-legged walking robot controlled by Raspberry Pi Pico W MicroPython firmware across 12 PWM servos.',
    tag: 'Physical Hardware',
    src: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/assets/images/spider_robot_real.jpg',
  },
  {
    id: 'spider-cad-assembly',
    projectSlug: 'quadruped-spider',
    projectTitle: '12-DOF Quadruped Spider Robot',
    group: 'Quadruped Spider',
    kind: 'image',
    title: 'Full Quadruped CAD & URDF Geometry',
    caption: 'Mechanical CAD assembly exported to URDF/Xacro and STL meshes for Isaac Sim and Gazebo visualization.',
    tag: 'CAD / URDF',
    src: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/assets/images/spider_robot_cad.jpg',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'avc-group',
    kind: 'Experience',
    organization: 'AVC Group',
    role: 'AI Implementation Specialist',
    meta: 'Industry Experience',
    summary:
      'Applying artificial intelligence engineering and practical automation workflows in an industrial and business technology environment.',
    highlights: [
      'Practical implementation of AI-assisted workflows and applied machine learning tooling',
      'Bridging technical prototyping with real-world operational constraints',
    ],
  },
  {
    id: 'kbtu',
    kind: 'Education',
    organization: 'Kazakh-British Technical University (KBTU)',
    role: 'B.S. in Robotics and Mechatronics',
    meta: 'Third-Year Undergraduate Student',
    summary:
      'Undergraduate engineering training in robotics, mechatronics, actuators and sensors, control systems, artificial intelligence, and physics-based robot simulation.',
    highlights: [
      'Diploma robotics research: Lexium Agro autonomous greenhouse mobile manipulator',
      'Hands-on coursework across ROS 2, NVIDIA Isaac Sim, deep learning, embedded microcontrollers, and PLC/industrial automation concepts',
    ],
  },
];

export const ADDITIONAL_REPOS: AdditionalRepo[] = [
  {
    name: 'Machine-Learning',
    url: 'https://github.com/ravonek/Machine-Learning',
    language: 'Python / Jupyter',
    tag: 'Academic Coursework',
    description:
      'Machine learning and data science coursework collection (HFU curriculum), including classification, regression, NLP notebooks, and an educational 3D Brain MRI SegResNet capstone skeleton.',
  },
  {
    name: 'Deep-Learning-HFU',
    url: 'https://github.com/ravonek/Deep-Learning-HFU',
    language: 'Python',
    tag: 'Academic Coursework',
    description: 'Introductory deep learning implementation exercises and model architecture scripts written in Python.',
  },
  {
    name: 'pp1_Courses',
    url: 'https://github.com/ravonek/pp1_Courses',
    language: 'C++',
    tag: 'Foundations',
    description: 'C++ programming fundamentals, algorithms, and structured problem-solving coursework.',
  },
  {
    name: 'GDScript',
    url: 'https://github.com/ravonek/GDScript',
    language: 'GDScript',
    tag: 'Side Exploration',
    description: '2D Godot game project exploring state machines, inventory constraints, and custom shaders in GDScript.',
  },
];
