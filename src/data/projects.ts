import type { Project, ProjectCategory } from '../types/portfolio';

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Robotics',
  'AI / Machine Learning',
  'Computer Vision',
  'Embedded Systems',
  'Automation',
];

export const PROJECTS: Project[] = [
  {
    slug: 'lexium-agro',
    priority: 1,
    featuredHero: true,
    title: 'Lexium Agro — Greenhouse Mobile Manipulator',
    subtitle: 'Autonomous Robotic Manipulation & Digital-Twin Control Architecture for Hydroponic Greenhouses',
    shortDescription:
      'KBTU diploma robotics research combining a 6-axis Schneider Electric Lexium Cobot, an 8-wheel omnidirectional mobile base, a four-finger adaptive gripper, NVIDIA Isaac Sim/Lab workflows, and fail-closed offline safety contracts.',
    categories: ['Robotics', 'AI / Machine Learning', 'Computer Vision', 'Automation'],
    statusLabel: 'Research Prototype · Sim & Bench Evidence',
    statusTone: 'amber',
    ownershipBadge: 'KBTU Diploma Team (4 Members)',
    repoName: 'Lexium_cobot',
    repoUrl: 'https://github.com/ravonek/Lexium_cobot',
    defaultBranch: 'main',
    primaryLanguage: 'Python',
    academicContext: 'Kazakh-British Technical University (KBTU) · Diploma Research Project · Supervisor: Tolengutov Rasul',
    cardImage: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/evidence/screenshots/stage6_final_sorted.png',
    cardImageAlt: 'Lexium Agro Stage 6 multi-tomato sorting simulation scene in NVIDIA Isaac Sim',
    cardImageTag: 'Featured · Simulation + Hardware Prototype',
    cardAnimatedPreview: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/previews/isaac_sim_motion.gif',
    technologies: [
      'NVIDIA Isaac Sim',
      'Isaac Lab',
      'Python',
      'ROS 2 (Jazzy Planned)',
      'URDF / USD / STEP',
      'Fusion 360',
      'RGB-D Perception',
      'Grasp Planning',
      'Fail-Closed Safety CI',
    ],
    quickSpecs: [
      { label: 'Manipulator', value: '6-DOF Lexium Cobot' },
      { label: 'Mobile Base', value: '8-Wheel Omni' },
      { label: 'Gripper', value: '4-Finger Adaptive' },
      { label: 'Offline CI Suite', value: '30 / 30 Passing' },
    ],
    overview: [
      'Lexium Agro ("Development of a Control System for an Autonomous Mobile Manipulator for Automating Agricultural Operations in Hydroponic Greenhouses") is a KBTU diploma research project designed around selective harvesting and gentle produce sorting—initially targeting tomatoes with a four-finger adaptive gripper.',
      'The platform integrates a 6-axis Schneider Electric Lexium Cobot mounted upright on an 8-wheel omnidirectional aluminium-profile mobile base, paired with an RGB-D perception architecture, constrained motion planning, and a state-machine sorting supervisor: observe -> detect -> localize in 3D -> plan -> approach -> grasp -> transfer -> sort -> log.',
      'The repository enforces strict provenance discipline: verified offline software contracts, recorded simulation benchmarks, experimental Isaac Lab clips, and physical bench hardware photographs are kept strictly separated so no simulation or bench clip is misrepresented as completed autonomous greenhouse harvesting.',
    ],
    engineeringProblem: [
      'Hydroponic greenhouses enable controlled year-round production, yet selective harvesting and quality sorting remain labor-intensive because fruit varies in size, ripeness, illumination, occlusion, and mechanical fragility.',
      'A fixed robotic arm cannot span full greenhouse rows, while directly deploying untested perception or manipulation code onto a 6-axis industrial cobot creates severe collision, joint-limit, and produce-damage risks.',
      'The core engineering problem is building a traceable, simulation-first control pipeline that validates kinematics, contact forces, RGB-D 3D localization, and fail-closed safety interlocks before any authorized physical hardware trial.',
    ],
    techGroups: [
      {
        group: 'Simulation & Modeling',
        items: ['NVIDIA Isaac Sim', 'NVIDIA Isaac Lab (Experimental)', 'PhysX', 'URDF / USD / XRDF', 'STEP / Fusion 360 CAD'],
      },
      {
        group: 'Software & Control Contracts',
        items: ['Python 3.10+', 'Sorting FSM & Latched E-Stop', 'Pinhole RGB-D Deprojection', 'Rigid SE(3) Transforms', 'ROS 2 Jazzy (Planned Adapter)'],
      },
      {
        group: 'Verification & Hardware',
        items: ['pytest (30 offline tests)', 'ruff & mypy', 'GitHub Actions CI', 'Schneider Electric Lexium Cobot', '8-Wheel Omni Base & 4-Finger Gripper'],
      },
    ],
    architectureSummary:
      'A pure offline domain layer (src/lexium_agro) isolates sorting decisions, safety-latched state transitions, RGB-D pinhole geometry, and explicit SE(3) transforms from simulator and vendor APIs. A safety monitor gates calibration, constrained planning, gripper supervision, and sorting FSM transitions, while the physical hardware backend is permanently fail-closed (raising HardwareAccessDenied) until independent safety review.',
    architectureDiagramId: 'lexium-agro',
    architectureInterfaces: [
      { name: 'src/lexium_agro/domain/state_machine.py', type: 'FSM + Safety', role: 'Timestamped state transitions with latched ESTOP and fault recovery.' },
      { name: 'src/lexium_agro/perception/rgbd.py', type: 'RGB-D Geometry', role: 'Rejects stale/out-of-range depth; performs documented metric pinhole deprojection.' },
      { name: 'src/lexium_agro/calibration/transforms.py', type: 'Kinematics / TF', role: 'Explicit T_parent_child and [x,y,z,w] quaternion composition without guessed hand-eye values.' },
      { name: 'src/lexium_agro/adapters/hardware.py', type: 'Fail-Closed Gate', role: 'Deliberate non-driver denying connect, arm, and mobile-base commands in software.' },
    ],
    implementationStages: [
      {
        title: '1. CAD & Robot Model Preparation',
        status: 'Reference Assets Archived · Sync Pending',
        tone: 'sky',
        details: [
          'Prepared mechanical reference models including cobot_gripper_reference.step, lexium_cobot.urdf, historical XRDF descriptions, and robot_cfg.py.',
          'Latest Ubuntu workstation USD/URDF meshes and mounting offsets are tracked via scripts/collect_workspace.py so older reference geometry never silently overwrites current CAD.',
        ],
      },
      {
        title: '2. Physics-Based Simulation (NVIDIA Isaac Sim)',
        status: 'Recorded Scene Evidence (Stage 6)',
        tone: 'emerald',
        details: [
          'Built scripted multi-tomato detection, grasping, and sorting simulation scenes in NVIDIA Isaac Sim with PhysX per-finger contact-force monitoring.',
          'Stage 6 recorded simulation scene tracked 5 detected targets -> 5 sorted -> 0 remaining with peak simulated contact force of 1.91 N under a 2.80 N simulation ceiling.',
        ],
      },
      {
        title: '3. Reinforcement Learning Exploration (Isaac Lab)',
        status: 'Experimental · No Claimed Trained Policy',
        tone: 'amber',
        details: [
          'Set up an experimental NVIDIA Isaac Lab workspace path (isaac_lab/) and recorded application footage (Isaac_Lab_2x.mp4).',
          'Explicitly documented as an experimental learning pipeline: no verified RL checkpoint, training curves, or trained rollout metric is claimed in the current revision.',
        ],
      },
      {
        title: '4. Offline Digital-Twin Software & Safety Contracts',
        status: 'Verified in CI (30/30 Tests)',
        tone: 'emerald',
        details: [
          'Implemented dependency-light Python package src/lexium_agro with fail-closed configs (simulator.backend: none), structured evidence metrics preserving numerators/denominators, and deterministic namespaced seeds.',
          'Verified with scripts/verify_handoff.py (214/214 declared files hashed), ruff lint, mypy static typing across 18 source files, pytest (30 passed), and lexium-agro-dry-run.',
        ],
      },
      {
        title: '5. Physical Hardware Assembly & Safety Verification',
        status: 'Assembled Prototype · Live Control Disabled',
        tone: 'slate',
        details: [
          'Physically assembled and photographed the 6-axis Lexium Cobot mounted upright on the 8-wheel omnidirectional base with the four-finger adaptive gripper installed on the wrist.',
          'Physical phone footage documents bench prototype hardware only; live autonomous controller execution remains intentionally blocked pending E-stop review, limit verification, and eye-in-hand calibration.',
        ],
      },
    ],
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/upright_robot_mobile_base.jpeg',
        alt: 'Schneider Electric Lexium Cobot mounted upright on an eight-wheel omnidirectional mobile base',
        caption: 'Physical mobile manipulator prototype: upright 6-axis Lexium Cobot on an aluminium-profile eight-wheel base.',
        tag: 'Hardware',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/real_lexium_gripper.jpeg',
        alt: 'Four-finger adaptive gripper installed on the Lexium Cobot wrist',
        caption: 'Installed four-finger adaptive end effector integrated onto the cobot wrist.',
        tag: 'Hardware',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/evidence/screenshots/stage6_final_sorted.png',
        alt: 'Stage 6 multi-tomato sorting simulation final scene in NVIDIA Isaac Sim',
        caption: 'Stage 6 recorded Isaac Sim scene: 5 targets detected, 5 sorted, 0 remaining (single simulated scene).',
        tag: 'Simulation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/evidence/screenshots/stage6_contact_forces.png',
        alt: 'Stage 6 simulated per-finger contact force curves',
        caption: 'Simulated per-finger contact-force traces against the 2.80 N ceiling (1.91 N peak displayed).',
        tag: 'Evaluation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/evidence/screenshots/stage6_benchmark.png',
        alt: 'Stage 6 benchmark category overview chart',
        caption: 'Stage 6 simulation benchmark categories and acceptance criteria.',
        tag: 'Evaluation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/robot_mount_view.jpeg',
        alt: 'Lexium Cobot mechanical mount and cabling view on mobile chassis',
        caption: 'Mechanical integration view showing cobot mount, frame structure, cabling, and omni wheels.',
        tag: 'Hardware',
      },
    ],
    videos: [
      {
        title: 'Isaac Sim — Scripted Manipulation Scene (2× Speed)',
        description: 'Recorded manipulation footage in NVIDIA Isaac Sim demonstrating approach, grasp, and sorting motion.',
        videoUrl: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/videos/Isaac_Sim_2x.mp4',
        posterUrl: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/evidence/screenshots/stage6_final_sorted.png',
        badge: 'Simulation',
        sizeNote: '1.7 MB MP4',
        evidenceNote: 'Recorded simulation run; not physical field evidence.',
      },
      {
        title: 'Isaac Lab — Application Recording (2× Speed)',
        description: 'Experimental NVIDIA Isaac Lab environment footage.',
        videoUrl: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/videos/Isaac_Lab_2x.mp4',
        posterUrl: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/sim_display_workstation.jpeg',
        badge: 'Experimental',
        sizeNote: '1.1 MB MP4',
        evidenceNote: 'Application recording only; does not represent a verified trained RL policy.',
      },
      {
        title: 'Physical Prototype Bench Recording',
        description: 'Phone video of the physical Lexium Cobot and gripper prototype on the lab bench.',
        videoUrl: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/videos/real_robot_phone_video.mp4',
        posterUrl: 'https://raw.githubusercontent.com/ravonek/Lexium_cobot/main/media/photos/real_lexium_gripper.jpeg',
        badge: 'Bench Hardware',
        sizeNote: '4.2 MB MP4',
        evidenceNote: 'Bench prototype demonstration; not autonomous greenhouse harvesting evidence.',
      },
    ],
    resultsSummary:
      'Every number in the repository is reported alongside its exact evidence scope and denominator rather than blended across incompatible trials.',
    metrics: [
      {
        label: 'Offline Verification Suite',
        value: '30 / 30 Passed',
        scope: 'pytest + ruff + mypy (18 files) + 214/214 handoff file integrity check',
        tone: 'emerald',
      },
      {
        label: 'Stage 6 Simulated Sorting',
        value: '5 / 5 Sorted',
        scope: 'One recorded Isaac Sim scene (0 remaining; multi-seed benchmark pending)',
        tone: 'sky',
      },
      {
        label: 'Peak Simulated Grasp Force',
        value: '1.91 N',
        scope: 'Simulated contact overlay under 2.80 N ceiling (VALID / STABLE_GRASP)',
        tone: 'sky',
      },
      {
        label: 'Phase 10 Historical Log',
        value: '5 / 5 Scenarios',
        scope: 'Historical terminal transcription (10,717 samples, 0.593 rad/s max vel, 29.98° min margin — raw scripts awaiting Ubuntu export)',
        tone: 'amber',
      },
    ],
    evidenceBoundaryNote:
      'Simulation scenes, historical Phase 10 terminal transcriptions, and bench hardware photographs are strictly separated. Live autonomous physical harvesting has NOT been executed or authorized; the hardware adapter is fail-closed by design.',
    contributionType: 'Collaborative Team Project',
    teamMembers: [
      'Sestrevatovskiy Ratmir',
      'Jumashev Tair',
      'Kaldybekov Adilkhan',
      'Maytan Yerassyl',
    ],
    supervisor: 'Tolengutov Rasul (KBTU)',
    myContribution: [
      'Contributed within the four-member KBTU diploma research team on the Lexium Agro simulation workspace, Isaac Sim/Lab experimentation, and repository engineering.',
      'Maintained the public repository, offline verification structure, evidence provenance documentation, and fail-closed architecture boundaries (github.com/ravonek/Lexium_cobot).',
      'Because this is a joint four-student thesis platform spanning mechanical assembly, CAD, simulation, and software, team-wide hardware fabrication and milestone progress are credited to the full team rather than claimed individually.',
    ],
    limitations: [
      'Latest Ubuntu Stage 6 / Phase 10 source scripts, raw JSON telemetry logs, and current USD/URDF meshes still need to be archived from the lab workstation.',
      'No verified trained reinforcement learning checkpoint, reward curve, or held-out policy rollout metric exists yet for the Isaac Lab path.',
      'Eye-in-hand camera calibration matrix (T_tool_camera), aligned RGB-D fruit dataset, and live ROS 2 Jazzy mobile navigation remain pending.',
      'Physical trials require an independent hardware safety review, verified joint/force limits, guarded workspace, and hardware emergency stop.',
    ],
    quickStartCommands: [
      'git clone https://github.com/ravonek/Lexium_cobot.git && cd Lexium_cobot',
      'python3 -m venv .venv && .venv/bin/python -m pip install -e ".[dev]"',
      '.venv/bin/python scripts/verify_handoff.py',
      '.venv/bin/python -m pytest -q && .venv/bin/lexium-agro-dry-run',
    ],
    keyFiles: [
      { path: 'src/lexium_agro/', purpose: 'Dependency-light offline domain layer, FSM, RGB-D pinhole math, and fail-closed hardware gate' },
      { path: 'docs/STATUS_AND_PROVENANCE.md', purpose: 'Strict audit separating verified offline checks, sim screenshots, and hardware status' },
      { path: 'docs/ARCHITECTURE.md', purpose: 'Subsystem boundaries, optical projection chain, and metrics schema' },
      { path: 'docs/SAFETY.md', purpose: 'Hardware safety policy and authorization gates before any physical motion' },
      { path: 'assets/robot/references/', purpose: 'Historical STEP, URDF, XRDF, and robot_cfg.py reference assets' },
    ],
  },

  {
    slug: 'ugv-rover',
    priority: 2,
    title: 'UGV + Manipulator Autonomous Rover',
    subtitle: 'ROS 2 Humble Navigation, NVIDIA Isaac Sim Digital Twin & RoArm M2-S Pick-and-Place',
    shortDescription:
      'Autonomous 4-wheel ground rover integrating Nav2 localization and path planning, NVIDIA Isaac Sim OmniGraph bridges, sim-to-real odometry synchronization, and color-driven 4-DOF robotic arm pick-and-place.',
    categories: ['Robotics', 'Computer Vision', 'Automation'],
    statusLabel: 'Integrated ROS 2 + Isaac Sim Stack',
    statusTone: 'emerald',
    ownershipBadge: 'Robotics Integration Project',
    repoName: 'ugvrover-project',
    repoUrl: 'https://github.com/ravonek/ugvrover-project',
    defaultBranch: 'main',
    primaryLanguage: 'Python',
    cardImage: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/isaac-sim-scene.jpeg',
    cardImageAlt: 'UGV Rover and RoArm M2-S inside NVIDIA Isaac Sim maze environment',
    cardImageTag: 'ROS 2 Humble · Nav2 · Isaac Sim',
    technologies: [
      'ROS 2 Humble',
      'Nav2 & AMCL',
      'NVIDIA Isaac Sim',
      'OmniGraph Bridges',
      'Python',
      'RoArm M2-S (4-DOF)',
      'URDF / USD / STL',
      'RViz2',
    ],
    quickSpecs: [
      { label: 'Middleware', value: 'ROS 2 Humble + Nav2' },
      { label: 'Packages', value: '4 ROS 2 Packages' },
      { label: 'Manipulator', value: '4-DOF RoArm M2-S' },
      { label: 'Twin Scene', value: 'navigation.usd' },
    ],
    overview: [
      'The UGV + Manipulator project combines a 4-wheel autonomous ground rover with a mounted 4-DOF RoArm M2-S robotic arm inside a unified ROS 2 Humble workspace and NVIDIA Isaac Sim digital twin.',
      'Starting from a color detection trigger (/colors: red, green, or yellow), the mission planner dispatches pickup and color-specific drop-off goals to Nav2, monitors simulated vs real odometry through a dedicated sync guard, and sequences pick-and-place arm trajectories upon arrival.',
      'The repository packages the complete ROS 2 workspace (ugv_rover, ugv_navigation2, roarm_m2_s, and robot description URDF/USD/STL meshes), Isaac Sim scene (simulation/navigation.usd), OmniGraph bridge captures, and recorded demo videos.',
    ],
    engineeringProblem: [
      'Autonomous mobile manipulation requires coordinating three tightly coupled subsystems—localization/path planning, velocity tracking between simulation and physical base odometry, and arm trajectory execution—without race conditions or frame mismatches.',
      'When bridging a digital twin in NVIDIA Isaac Sim with ROS 2 Nav2 and a physical rover, drift between simulated odometry (/odom_sim) and physical odometry (/odom) can destabilize pickup alignment before the manipulator even engages.',
    ],
    techGroups: [
      {
        group: 'Navigation & ROS 2',
        items: ['ROS 2 Humble', 'Nav2 Action Server', 'AMCL Localization', 'Occupancy Grid Maps', 'RViz2 & colcon'],
      },
      {
        group: 'Digital Twin & Bridges',
        items: ['NVIDIA Isaac Sim', 'navigation.usd', 'OmniGraph Odometry + TF', 'OmniGraph LiDAR -> LaserScan', 'Differential Drive & Articulation Control'],
      },
      {
        group: 'Manipulation & Vision',
        items: ['RoArm M2-S (4-DOF)', 'Color Detector (camera2.py)', 'Pick-and-Place State Machine', 'sim_real_sync_guard', 'URDF / Xacro / STL Meshes'],
      },
    ],
    architectureSummary:
      'NVIDIA Isaac Sim hosts the 4-wheel UGV, 4-DOF RoArm M2-S, and maze scene (navigation.usd), exporting clock, odometry, TF, and LaserScan while subscribing to Twist and joint commands via OmniGraph. On the ROS 2 Humble side, camera2.py publishes /colors to ugv_rover (ColorGoalNavigator), which drives Nav2 (/navigate_to_pose), routes velocity through sim_real_sync_guard (/cmd_vel_sim -> /cmd_vel using /odom_sim vs /odom), and hands off /goal_done to roarm_m2_s.',
    architectureDiagramId: 'ugv-rover',
    architectureInterfaces: [
      { name: '/colors', type: 'Vision -> Planner', role: 'Publishes detected target cube color (red, green, or yellow) to trigger routing.' },
      { name: '/navigate_to_pose', type: 'Nav2 Action', role: 'Executes pickup route and color-specific drop-off trajectories on the occupancy map.' },
      { name: '/cmd_vel_sim -> /cmd_vel', type: 'Sync Guard', role: 'sim_real_sync_guard compares /odom_sim and /odom to emit corrected rover velocity commands.' },
      { name: '/goal_done & /joint_command', type: 'Arm Handoff', role: 'Coordinates pickup, transport hold, placement, and home return on the RoArm M2-S.' },
    ],
    implementationStages: [
      {
        title: 'Isaac Sim Scene & OmniGraph Bridges',
        status: 'Implemented',
        tone: 'emerald',
        details: [
          'Built simulation/navigation.usd pairing the UGV rover, RoArm M2-S, maze walls, and target cubes.',
          'Configured three OmniGraph pipelines: Odometry + TF publishing, LiDAR beam-to-LaserScan conversion, and Twist differential-drive + arm articulation control.',
        ],
      },
      {
        title: 'Nav2 Stack & Robot Description',
        status: 'Implemented',
        tone: 'emerald',
        details: [
          'Configured ugv_navigation2 with real and simulation parameter sets, packaged map (my_map.yaml), RViz2 layouts, and bringup launch files.',
          'Exported full robot URDF, USD physics/sensor layers, and STL meshes in the description package with Gazebo and RViz visualization launch files.',
        ],
      },
      {
        title: 'Mission Logic, Sim-Real Sync & Pick-and-Place',
        status: 'Implemented',
        tone: 'emerald',
        details: [
          'Implemented ColorGoalNavigator (nav2.py) and sim_real_sync_guard.py inside ugv_rover to close the odometry gap between simulated and real rover motion.',
          'Integrated roarm_m2_s nodes (camera2.py, roarm_.py, pick_place_script.py) publishing /joint_command and /motion_matrix.',
        ],
      },
    ],
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/isaac-sim-scene.jpeg',
        alt: 'Isaac Sim scene with UGV Rover, RoArm M2-S, maze, and target cube',
        caption: 'NVIDIA Isaac Sim digital twin showing the 4-wheel UGV rover, RoArm M2-S, maze walls, and cube target.',
        tag: 'Simulation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/rviz-nav2-map.jpeg',
        alt: 'RViz2 view showing occupancy map, localization, and LaserScan',
        caption: 'RViz2 & Nav2 occupancy grid map, AMCL localization, LaserScan feedback, and planned path.',
        tag: 'RViz / Nav2',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/omnigraph-control.jpeg',
        alt: 'Isaac Sim OmniGraph Twist and articulation control bridge',
        caption: 'OmniGraph pipeline connecting ROS 2 Twist commands to differential drive and arm articulation controllers.',
        tag: 'Architecture',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/omnigraph-odometry.jpeg',
        alt: 'Isaac Sim OmniGraph odometry and TF publishing bridge',
        caption: 'OmniGraph odometry and transform tree (TF) bridge to ROS 2 Humble.',
        tag: 'Architecture',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/omnigraph-lidar.jpeg',
        alt: 'Isaac Sim OmniGraph LiDAR to LaserScan bridge',
        caption: 'OmniGraph virtual LiDAR sensor conversion to ROS 2 LaserScan messages.',
        tag: 'Architecture',
      },
    ],
    videos: [
      {
        title: 'UGV + Manipulator Demo Overview (12.3 s)',
        description: 'Overview demonstration video stored in docs/assets/videos/demo-overview.mp4 (720×1280).',
        videoUrl: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/videos/demo-overview.mp4',
        posterUrl: 'https://raw.githubusercontent.com/ravonek/ugvrover-project/main/docs/assets/photos/isaac-sim-scene.jpeg',
        badge: 'Demo Video',
        sizeNote: '4.6 MB MP4',
        evidenceNote: 'Additional field-test .mov recordings are archived in docs/assets/videos/ on GitHub.',
      },
    ],
    resultsSummary:
      'End-to-end ROS 2 Humble navigation, Isaac Sim OmniGraph bridging, RViz2 visualization, and color-triggered pick-and-place mission sequencing are packaged and documented with screenshots and demonstration videos. Quantitative success-rate benchmarks across repeated randomized trials are not tabulated in the repository, so functional deliverables are reported directly without invented percentages.',
    metrics: [
      { label: 'ROS 2 Packages', value: '4 Packages', scope: 'ugv_rover, ugv_navigation2, roarm_m2_s, robot description', tone: 'emerald' },
      { label: 'OmniGraph Bridges', value: '3 Graphs', scope: 'Odometry + TF, LiDAR LaserScan, Twist + Articulation control', tone: 'sky' },
      { label: 'Color Routing Targets', value: '3 Classes', scope: 'Red, green, and yellow color-specific drop routes via /colors', tone: 'sky' },
      { label: 'Recorded Footage', value: '4 Videos', scope: 'demo-overview.mp4 + field-test-01..03.mov in docs/assets/videos', tone: 'emerald' },
    ],
    evidenceBoundaryNote:
      'No quantitative navigation accuracy percentage or grasp success rate table is published in the repository; claims are restricted to the documented software packages, OmniGraph bridges, RViz/Isaac Sim screenshots, and recorded demonstration clips.',
    contributionType: 'Collaborative Team Project',
    myContribution: [
      'Developed, structured, and maintained the ROS 2 Humble workspace, Isaac Sim OmniGraph digital-twin integration, architecture documentation, and packaged setup in github.com/ravonek/ugvrover-project.',
      'Integrated navigation goal logic, sim-to-real odometry follower workflow (sim_real_sync_guard), and RoArm M2-S pick-and-place coordination with the robot description assets.',
    ],
    limitations: [
      'Color detection uses basic camera color cues (/colors) rather than robust lighting-invariant learned 6-DOF pose estimation.',
      'No automated multi-trial benchmark log quantifying navigation path error or pick-and-place repeatability is yet archived in the repo.',
      'The exported robot description package retains its auto-generated package name to preserve existing launch compatibility.',
    ],
    quickStartCommands: [
      'git clone https://github.com/ravonek/ugvrover-project.git && cd ugvrover-project/ros2_ws',
      'source /opt/ros/humble/setup.bash && colcon build --symlink-install && source install/setup.bash',
      'ros2 launch ugv_navigation2 bringup_real.launch.py',
      'ros2 launch ugv_rover ugv_all.launch.py && ros2 launch roarm_m2_s roarm_all.launch.py',
    ],
    keyFiles: [
      { path: 'ros2_ws/src/ugv_rover/', purpose: 'ColorGoalNavigator (nav2.py), sim_real_sync_guard.py, and mission launch files' },
      { path: 'ros2_ws/src/ugv_navigation2/', purpose: 'Nav2 real/sim parameter configs, occupancy map (my_map.yaml), and RViz2 configs' },
      { path: 'ros2_ws/src/roarm_m2_s/', purpose: 'Camera color input (camera2.py), RoArm control, and pick-and-place sequencer' },
      { path: 'simulation/navigation.usd', purpose: 'Main NVIDIA Isaac Sim scene containing the UGV, RoArm M2-S, maze, and target cubes' },
      { path: 'docs/architecture.md', purpose: 'Topic-level ROS 2 architecture and behavior sequence documentation' },
    ],
  },

  {
    slug: 'quadruped-spider',
    priority: 3,
    title: '12-DOF Quadruped Spider Robot',
    subtitle: 'Biomimetic Walking Robot with Raspberry Pi Pico W Firmware & NVIDIA Isaac Sim Physics',
    shortDescription:
      'Four-legged 12-DOF walking robot combining MicroPython 50 Hz PWM servo control, per-joint calibration, and trot-gait interpolation on Raspberry Pi Pico W with URDF/USD physics validation in NVIDIA Isaac Sim.',
    categories: ['Robotics', 'Embedded Systems'],
    statusLabel: 'Hardware Built + Isaac Sim Validated',
    statusTone: 'emerald',
    ownershipBadge: 'KBTU Robotics Team (4 Members)',
    repoName: 'RobotSpiderFinalProject',
    repoUrl: 'https://github.com/ravonek/RobotSpiderFinalProject',
    defaultBranch: 'main',
    primaryLanguage: 'Python',
    academicContext: 'Kazakh-British Technical University (KBTU) · Robotics Final Project · Autumn 2024 · Advisor: Ilyas Muhammad',
    cardImage: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/assets/images/spider_robot_real.jpg',
    cardImageAlt: 'Completed 12-DOF quadruped spider robot hardware prototype',
    cardImageTag: '12-DOF Hardware · MicroPython · Isaac Sim',
    technologies: [
      'MicroPython',
      'Raspberry Pi Pico W',
      'NVIDIA Isaac Sim',
      'URDF / Xacro / STL',
      '12× PWM Servos',
      'Trot Gait Kinematics',
      'PD Joint Control',
      'CAD Design',
    ],
    quickSpecs: [
      { label: 'Degrees of Freedom', value: '12 DOF (4 × 3)' },
      { label: 'Controller', value: 'Raspberry Pi Pico W' },
      { label: 'Actuation', value: '12× 50 Hz PWM Servos' },
      { label: 'Simulator', value: 'NVIDIA Isaac Sim' },
    ],
    overview: [
      'The Quadruped Spider Robot is a biomimetic 4-legged walking platform built as a comprehensive KBTU Robotics Final Project. Each leg features 3 actuated joints—Hip (Coxa) for horizontal yaw, Femur for vertical lift, and Tibia for foot placement—giving 12 total degrees of freedom.',
      'The project bridges embedded real-time hardware and physics simulation: a Raspberry Pi Pico W executes MicroPython PWM control with per-joint neutral offsets and mirrored-axis direction mapping, while an NVIDIA Isaac Sim workflow loads the exported URDF/USD robot model to test PD stiffness/damping gains and keyframe gaits before running on hardware.',
    ],
    engineeringProblem: [
      'Coordinating 12 hobby servos across four symmetric legs introduces mechanical alignment offsets, mirrored mounting directions between left and right legs, power-rail brownout hazards, and tipping instability during stepping.',
      'Testing uncalibrated joint commands directly on physical 3D-printed links risks servo binding or structural damage. A simulation-first validation workflow paired with per-joint calibration and smooth trajectory interpolation is required to achieve repeatable trot locomotion.',
    ],
    techGroups: [
      {
        group: 'Embedded Firmware & Hardware',
        items: ['Raspberry Pi Pico W', 'MicroPython 1.20+', '50 Hz PWM Generation', '12× Hobby Servo Motors', 'External 5–6V High-Current Power Bus'],
      },
      {
        group: 'Simulation & Mechanical Assets',
        items: ['NVIDIA Isaac Sim 4.0+', 'URDF / Xacro (paukrobotFinished)', 'USD Conversion', 'STL Link Meshes', 'PD Stiffness & Damping Tuning'],
      },
      {
        group: 'Locomotion Control',
        items: ['Diagonal-Pair Trot Gait', 'Per-Joint Neutral Offset Calibration', 'Mirrored Joint Direction Mapping', 'Keyframe Trajectory Interpolation'],
      },
    ],
    architectureSummary:
      'A shared mechanical model (CAD -> URDF/Xacro + STL meshes) feeds both physical assembly and NVIDIA Isaac Sim (USD + PhysX contact physics + PD joint controllers). On hardware, the Raspberry Pi Pico W runs a MicroPython gait state machine that maps diagonal leg pairs (FL+BR, FR+BL) through Lift -> Swing -> Place -> Pull keyframes, applies per-joint neutral calibration and direction inversion, and outputs 50 Hz PWM signals to all 12 servos powered by an isolated 5–6V rail.',
    architectureDiagramId: 'quadruped-spider',
    architectureInterfaces: [
      { name: 'firmware/pico/robotSpiderMove-1.py', type: 'MicroPython Firmware', role: '50 Hz PWM servo driver, per-joint calibration table, and interpolated trot gait.' },
      { name: 'sim/isaac/robotSpiderSimulation.py', type: 'Isaac Sim Script', role: 'Loads URDF/USD model, configures PD gains, and replays locomotion keyframes under gravity.' },
      { name: 'assets/urdf/robot/urdf/paukrobotFinished.xacro', type: 'Robot Description', role: 'Complete 12-joint kinematic chain and STL meshes for Isaac Sim, RViz, and Gazebo.' },
    ],
    implementationStages: [
      {
        title: 'Mechanical CAD & URDF Export',
        status: 'Completed',
        tone: 'emerald',
        details: [
          'Designed the central body chassis and four 3-DOF leg assemblies (arm1..arm4 a/b/c links) with STL meshes.',
          'Packaged ROS-compatible URDF/Xacro descriptions with display and Gazebo launch files.',
        ],
      },
      {
        title: 'NVIDIA Isaac Sim Physics Validation',
        status: 'Completed',
        tone: 'emerald',
        details: [
          'Converted the URDF into Isaac Sim to validate joint directions, contact friction, gravity balance, and PD stiffness/damping gains.',
          'Refined keyframe gait timing in simulation before hardware execution.',
        ],
      },
      {
        title: 'MicroPython Firmware & Physical Assembly',
        status: 'Hardware Demonstrated',
        tone: 'emerald',
        details: [
          'Implemented 12-channel 50 Hz PWM servo control on Raspberry Pi Pico W with neutral offset calibration and mirrored joint inversion.',
          'Built and tested the physical 12-DOF robot using a dedicated high-current 5–6V servo supply sharing common ground with the Pico W.',
        ],
      },
    ],
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/assets/images/spider_robot_real.jpg',
        alt: 'Assembled 12-DOF quadruped spider robot on workbench',
        caption: 'Completed physical 12-DOF quadruped spider robot prototype.',
        tag: 'Hardware',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/assets/images/spider_robot_cad.jpg',
        alt: 'Full CAD assembly of the quadruped spider robot',
        caption: 'Full 3D mechanical CAD assembly showing the central chassis and 4 symmetric 3-DOF legs.',
        tag: 'CAD',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/assets/images/spider_leg_cad.jpg',
        alt: 'Single 3-DOF quadruped leg CAD showing Coxa, Femur, and Tibia joints',
        caption: 'Detailed 3-DOF leg CAD illustrating Coxa (hip yaw), Femur (lift), and Tibia (foot placement) joints.',
        tag: 'CAD',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/RobotSpiderFinalProject/main/docs/control_flow.png.jpg',
        alt: 'Quadruped robot control flow diagram',
        caption: 'System control flow from gait state machine to calibrated PWM actuation.',
        tag: 'Architecture',
      },
    ],
    externalDemos: [
      {
        label: 'Watch Simulation & Real Robot Demo Videos (Google Drive)',
        url: 'https://drive.google.com/drive/folders/1JOmnBiBbxM2T4DoV4F1_lLgWAIMYvdh8?usp=sharing',
        note: 'Official project demo folder linked directly in the repository README (includes Isaac Sim and physical walking recordings).',
      },
    ],
    resultsSummary:
      'Delivered a functioning 12-DOF physical quadruped prototype with calibrated servo control and interpolated trot-style walking, mirrored by an Isaac Sim physics replay environment. Walking speed and energy metrics were not instrumented, so outcomes are documented by verified functional deliverables and linked demo videos.',
    metrics: [
      { label: 'Kinematic Chain', value: '12 DOF', scope: '4 legs × 3 joints (Coxa, Femur, Tibia)', tone: 'emerald' },
      { label: 'PWM Control Rate', value: '50 Hz', scope: 'MicroPython 12-channel servo actuation with per-joint offsets', tone: 'sky' },
      { label: 'Gait Pattern', value: 'Trot Sequence', scope: 'Diagonal leg pairs executing Lift -> Swing -> Place -> Pull', tone: 'emerald' },
      { label: 'Dual Validation', value: 'Sim + Real', scope: 'NVIDIA Isaac Sim PD replay + physical Raspberry Pi Pico W prototype', tone: 'emerald' },
    ],
    evidenceBoundaryNote:
      'Locomotion uses open-loop keyframe interpolation rather than closed-loop IMU balance feedback or RL policies; hardware walking and Isaac Sim demos are linked via the repository’s Google Drive folder.',
    contributionType: 'Collaborative Team Project',
    teamMembers: [
      'Kaldybekov Adilkhan',
      'Bolat Aliyanur',
      'Jumashev Tair',
      'Ridvan Tairov',
    ],
    supervisor: 'Ilyas Muhammad (KBTU · Autumn 2024)',
    myContribution: [
      'Collaborated across a four-student KBTU robotics team on the 12-DOF spider robot architecture, Isaac Sim URDF/physics workflow, MicroPython servo control pipeline, and repository documentation.',
      'All mechanical design, assembly, simulation, and firmware achievements are accurately attributed as a joint team final project.',
    ],
    limitations: [
      'Gait execution is keyframe-based and open-loop without onboard IMU attitude feedback or closed-loop foot-contact sensing.',
      'Does not yet incorporate inverse-kinematics foot-trajectory generation or terrain adaptation.',
      'Simulation script CLI flags (e.g., stiffness/cycles) require editing parameters directly in code unless extended.',
    ],
    quickStartCommands: [
      'git clone https://github.com/ravonek/RobotSpiderFinalProject.git && cd RobotSpiderFinalProject',
      '# Simulation (inside NVIDIA Isaac Sim Python environment):',
      'python sim/isaac/robotSpiderSimulation.py',
      '# Hardware (Raspberry Pi Pico W with MicroPython):',
      'ampy --port /dev/ttyACM0 put firmware/pico/robotSpiderMove-1.py main.py',
    ],
    keyFiles: [
      { path: 'README.md', purpose: 'Full hardware overview, wiring safety notes, Isaac Sim workflow, and Google Drive demos' },
      { path: 'assets/urdf/spider_robot.urdf', purpose: 'Exported 12-DOF URDF description for physics simulation' },
      { path: 'assets/images/', purpose: 'Physical robot photography and CAD renders of full chassis and leg mechanism' },
      { path: 'docs/control_flow.png.jpg', purpose: 'Control flow schematic for gait interpolation and servo output' },
    ],
  },

  {
    slug: 'traffic-sign-detection',
    priority: 4,
    title: 'Traffic Sign Detection with YOLO11n',
    subtitle: 'Controlled Computer Vision Experiment on HSV Brightness Augmentation & Failure Analysis',
    shortDescription:
      'Reproducible CSCI1409 Deep Learning project fine-tuning YOLO11n on 4 road-sign classes with SHA-256/perceptual-hash leakage control, single-variable hsv_v experimentation, locked test evaluation (0.9183 mAP@0.50), and manual failure analysis.',
    categories: ['Computer Vision', 'AI / Machine Learning'],
    statusLabel: 'Completed · Locked Test Evaluated',
    statusTone: 'emerald',
    ownershipBadge: 'Individual Project (KBTU)',
    repoName: 'Traffic-Sign-Detection',
    repoUrl: 'https://github.com/ravonek/Traffic-Sign-Detection',
    defaultBranch: 'main',
    primaryLanguage: 'Jupyter Notebook / Python',
    academicContext: 'KBTU · CSCI1409 Deep Learning · Fall 2026 · Individual Bonus Project',
    cardImage: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/prediction_road111.png',
    cardImageAlt: 'YOLO11n road sign detection bounding box prediction on held-out test image',
    cardImageTag: 'Computer Vision · 0.9183 mAP@0.50',
    technologies: [
      'YOLO11n (Ultralytics)',
      'PyTorch',
      'Python 3.11',
      'Computer Vision',
      'PASCAL VOC -> YOLO',
      'Perceptual Hash Audit',
      'Controlled Experiments',
      'Failure Analysis',
    ],
    quickSpecs: [
      { label: 'Test mAP@0.50', value: '0.9183' },
      { label: 'Test Precision', value: '0.9315' },
      { label: 'Test Recall', value: '0.8717' },
      { label: 'Dataset', value: '877 imgs · 1,244 objs' },
    ],
    overview: [
      'This individual CSCI1409 Deep Learning project fine-tunes a pretrained YOLO11n detector to localize and classify four road-sign categories—crosswalk, speedlimit, stop, and trafficlight—using strict experimental hygiene.',
      'Rather than blindly stacking augmentations, the study poses one explicit hypothesis before training: does moderate HSV brightness jitter (hsv_v = 0.35 vs 0.00) improve validation detection under varied lighting when every other hyperparameter, random seed, and grouped split is held constant?',
      'The repository commits the fully executed notebook (10/10 cells), exact JSON/CSV audit manifests, learning curves, manually reviewed failure cases, the verified 5.44 MB selected checkpoint (final_best.pt), and qualitative before/after 15-second driving demo videos.',
    ],
    engineeringProblem: [
      'Small public road-sign datasets suffer from severe class imbalance (783 speed-limit annotations vs only 91 stop signs), near-duplicate frames that can leak across train/validation/test splits, and lighting shifts between shadowed and sunlit scenes.',
      'Evaluating models responsibly requires preventing near-duplicate split leakage, isolating a single experimental variable, locking the test set until model selection is complete, and inspecting where the selected detector still fails.',
    ],
    techGroups: [
      {
        group: 'Detection & Training',
        items: ['YOLO11n (yolo11n.pt)', 'Ultralytics 8.3.220', 'PyTorch', 'SGD (lr=0.01, wd=0.0005)', '512×512 · 14 Epochs · Deterministic Seed 42'],
      },
      {
        group: 'Data Hygiene & Evaluation',
        items: ['PASCAL VOC XML Parser', 'SHA-256 + Perceptual Hash Grouping (d ≤ 4)', 'Locked Test Hold-Out', 'Manual Error Inspection', 'CSV/JSON Evidence Export'],
      },
    ],
    architectureSummary:
      'Raw PASCAL VOC XML annotations (877 images, 1,244 objects) pass through integrity validation and SHA-256 + perceptual-hash clustering (Hamming distance ≤ 4) before splitting into Train (559), Validation (140), and locked Test (178). Two controlled YOLO11n runs hold all geometry, flip, mosaic, mixup, hue, and saturation settings off and vary only hsv_v (0.00 vs 0.35). Validation mAP@0.50 selects experiment_brightness_035, which is evaluated once on the locked test split and inspected on exported failure cases.',
    architectureDiagramId: 'traffic-sign-detection',
    architectureInterfaces: [
      { name: 'Dataset Split (Seed 42)', type: 'Train / Val / Test', role: '559 train (797 objs) · 140 val (191 objs) · 178 locked test (256 objs).' },
      { name: 'Controlled Variable', type: 'hsv_v Ablation', role: 'Baseline hsv_v=0.00 vs Experiment hsv_v=0.35; all other transforms disabled.' },
      { name: 'weights/final_best.pt', type: '5.44 MB Checkpoint', role: 'Byte-identical copy of experiment_brightness_035/best.pt with published SHA-256.' },
    ],
    implementationStages: [
      {
        title: 'Dataset Audit & Hash-Grouped Splitting',
        status: 'Verified (evidence/dataset_audit.json)',
        tone: 'emerald',
        details: [
          'Validated missing annotations, unknown class names, image dimensions, and bounding box bounds across 877 images and 1,244 labeled objects.',
          'Grouped images by SHA-256 and perceptual hash (Hamming distance ≤ 4) before splitting so exact and near-duplicate groups cannot cross train/val/test boundaries.',
        ],
      },
      {
        title: 'Controlled Brightness Augmentation Study',
        status: 'Completed on Fixed Split',
        tone: 'emerald',
        details: [
          'Trained baseline_no_brightness (hsv_v = 0.00, 51.48 min) and experiment_brightness_035 (hsv_v = 0.35, 49.35 min) from yolo11n.pt on Apple M3 CPU.',
          'Selected experiment_brightness_035 by predefined validation rule (highest val mAP@0.50, Precision tie-breaker): Recall rose +0.0367 and mAP@0.50 rose +0.0085 with −0.0206 Precision trade-off.',
        ],
      },
      {
        title: 'Locked Test Evaluation & Failure Analysis',
        status: 'Completed & Audited',
        tone: 'emerald',
        details: [
          'Evaluated weights/final_best.pt once on the locked 178-image test split: Precision 0.9315, Recall 0.8717, mAP@0.50 0.9183, mAP@0.50:0.95 0.7403.',
          'Manually reviewed three concrete failure modes (road100.png circular speed-limit misclassified as stop, road124.png cropped/dark traffic lights missed, road319.png distant small crosswalk misclassified).',
        ],
      },
    ],
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/test_predictions_8.png',
        alt: 'Eight held-out test set predictions from the selected YOLO11n model',
        caption: 'Eight held-out test-set detections from weights/final_best.pt (confidence threshold 0.25).',
        tag: 'Evaluation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/experiment_brightness_035_results.png',
        alt: 'Learning curves for the hsv_v=0.35 brightness augmentation experiment',
        caption: 'Selected experiment_brightness_035 training and validation curves over 14 epochs.',
        tag: 'Evaluation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/baseline_no_brightness_results.png',
        alt: 'Learning curves for the hsv_v=0.00 baseline run',
        caption: 'Baseline run (hsv_v = 0.00) training and validation curves under identical fixed settings.',
        tag: 'Evaluation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/failure_01.png',
        alt: 'Failure case road100.png showing speedlimit sign predicted as stop',
        caption: 'Manual failure review #1 (road100.png): circular speed-limit 50 sign predicted as stop (0.99 conf).',
        tag: 'Evaluation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/failure_02.png',
        alt: 'Failure case road124.png showing missed small dark traffic lights',
        caption: 'Manual failure review #2 (road124.png): crosswalk detected at 1.00, while 3 small/cropped traffic lights are missed.',
        tag: 'Evaluation',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/failure_03.png',
        alt: 'Failure case road319.png showing distant small crosswalk ambiguity',
        caption: 'Manual failure review #3 (road319.png): distant small crosswalk unmatched with overlapping 0.33 speedlimit box.',
        tag: 'Evaluation',
      },
    ],
    videos: [
      {
        title: 'Qualitative Road-Drive Inference Demo (15 s · 1280×720 · 30 fps)',
        description: 'Predicted bounding boxes overlaid on a 15-second road sequence using weights/final_best.pt.',
        videoUrl: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/demo/road_drive_15s_yolo11n_predicted.mp4',
        posterUrl: 'https://raw.githubusercontent.com/ravonek/Traffic-Sign-Detection/main/evidence/prediction_road111.png',
        badge: 'Inference Video',
        sizeNote: '18.3 MB MP4 · On-demand load',
        evidenceNote: 'Qualitative demonstration only; quantitative evaluation comes from the locked 178-image test split.',
      },
    ],
    resultsSummary:
      'On the fixed validation split, enabling moderate brightness jitter (hsv_v = 0.35) improved Recall (+0.0367) and mAP@0.50 (+0.0085) with a small Precision trade-off (−0.0206). Locked test evaluation confirmed 0.9183 mAP@0.50 and 0.7403 mAP@0.50:0.95.',
    metrics: [
      { label: 'Locked Test Precision', value: '0.9315', scope: 'Evaluated once on 178 test images (conf=0.001, NMS IoU=0.70)', tone: 'emerald' },
      { label: 'Locked Test Recall', value: '0.8717', scope: '256 total ground-truth road-sign objects across 4 classes', tone: 'emerald' },
      { label: 'Locked Test mAP@0.50', value: '0.9183', scope: 'Selected experiment_brightness_035 checkpoint', tone: 'emerald' },
      { label: 'Locked Test mAP@0.50:0.95', value: '0.7403', scope: 'Strict multi-IoU localization metric', tone: 'sky' },
    ],
    comparisonTable: {
      title: 'Controlled Validation Comparison (Seed 42 · 14 Epochs · 512×512)',
      headers: ['Metric', 'Baseline (hsv_v = 0.00)', 'Experiment (hsv_v = 0.35)', 'Observed Delta'],
      rows: [
        { metric: 'Validation Precision', baseline: '0.9404', experiment: '0.9198', note: '−0.0206' },
        { metric: 'Validation Recall', baseline: '0.8548', experiment: '0.8915', note: '+0.0367' },
        { metric: 'Validation mAP@0.50', baseline: '0.9098', experiment: '0.9184', note: '+0.0085 (Selected)' },
        { metric: 'Validation mAP@0.50:0.95', baseline: '0.7559', experiment: '0.7611', note: '+0.0052' },
        { metric: 'Training Time (Apple M3 CPU)', baseline: '51.48 min', experiment: '49.35 min', note: 'Single run each' },
      ],
    },
    evidenceBoundaryNote:
      'Findings apply to this single seeded controlled split (877 images); run-to-run variance across multiple seeds was not measured, and this educational detector is not validated for safety-critical autonomous driving.',
    contributionType: 'Individual Project',
    myContribution: [
      'Executed the complete individual CSCI1409 Deep Learning experiment: dataset audit, SHA-256/perceptual-hash splitting, both controlled YOLO11n training runs, locked test evaluation, failure case review, checkpoint verification, and qualitative road-video inference.',
      'Preserved full reproducible artifacts (executed Colab notebook, JSON/CSV evidence logs, defense deck, and SHA-256-verified weights) in github.com/ravonek/Traffic-Sign-Detection.',
    ],
    limitations: [
      'Small, class-imbalanced dataset (783 speedlimit objects vs 91 stop signs).',
      'Single training run per condition on CPU; multi-seed statistical variance was not computed.',
      'Original source-video IDs are absent from the public dataset, so perceptual hashing reduces but cannot mathematically guarantee zero same-video frame overlap.',
      'Small distant signs, cropped signal heads, and low-contrast dark traffic lights remain error-prone at 512×512 input resolution.',
    ],
    quickStartCommands: [
      'git clone https://github.com/ravonek/Traffic-Sign-Detection.git && cd Traffic-Sign-Detection',
      'python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt',
      '# Run inference with the verified selected checkpoint:',
      'python -c "from ultralytics import YOLO; YOLO(\'weights/final_best.pt\').predict(source=\'path/to/image.jpg\', imgsz=512, conf=0.25)"',
    ],
    keyFiles: [
      { path: 'CSCI1409_Bonus_Traffic_Signs_Colab.ipynb', purpose: 'Fully executed notebook (10/10 code cells) reproducing audit, training, and test eval' },
      { path: 'weights/final_best.pt', purpose: 'Selected 5.44 MB YOLO11n checkpoint (experiment_brightness_035)' },
      { path: 'evidence/', purpose: 'Raw JSON/CSV metrics, learning curves, test predictions, and manually reviewed failure figures' },
      { path: 'demo/road_drive_15s_yolo11n_predicted.mp4', purpose: '15-second 720p qualitative road-sign detection video' },
    ],
  },

  {
    slug: 'bmo-voice-assistant',
    priority: 5,
    title: 'BMO Cloud Voice Assistant Prototype',
    subtitle: 'Modular Bilingual (RU/EN) Conversational AI Architecture for Raspberry Pi 5',
    shortDescription:
      'Privacy-conscious, modular Python 3.11 voice assistant architecture targeting Raspberry Pi 5 with cloud STT/LLM (store=False), local Piper RU/EN neural TTS, atomic SQLite cost guards, Unix-socket service mode, and 32 offline mock-verified tests.',
    categories: ['AI / Machine Learning', 'Embedded Systems'],
    statusLabel: 'Software Verified (32 Tests) · Pi Acceptance Pending',
    statusTone: 'amber',
    ownershipBadge: 'Personal Prototype (Upstream MIT Attribution)',
    repoName: 'BMO_voiceAssistant',
    repoUrl: 'https://github.com/ravonek/BMO_voiceAssistant',
    defaultBranch: 'main',
    primaryLanguage: 'Python',
    cardImageAlt: 'BMO Cloud Voice Assistant modular Raspberry Pi 5 audio, LLM, Piper TTS, and budget guard architecture',
    cardImageTag: 'Raspberry Pi 5 · Python · Local Piper TTS',
    useDiagramCardCover: true,
    technologies: [
      'Python 3.11',
      'Raspberry Pi 5',
      'OpenAI Responses & STT API',
      'Piper TTS (RU/EN Local)',
      'SQLite Cost Ledger',
      'Unix Socket / systemd',
      'YUYV USB Camera',
      'pytest (Mock Suite)',
    ],
    quickSpecs: [
      { label: 'Target Board', value: 'Raspberry Pi 5' },
      { label: 'Local Speech', value: 'Piper TTS (RU / EN)' },
      { label: 'Offline Tests', value: '32 / 32 Passed' },
      { label: 'Pi Hardware QA', value: 'Pending Acceptance' },
    ],
    overview: [
      'BMO Cloud Assistant is a modular bilingual (Russian / English) conversational voice assistant engineered for Raspberry Pi 5. Rather than running heavy local LLMs or streaming continuous audio/video, it routes explicit push-to-talk (PTT) or follow-up voice turns through cloud transcription and OpenAI Responses (store=False) while synthesizing speech locally on-device using SHA-256-verified Piper neural voice models.',
      'A single state controller (bmo/core/controller.py) coordinates audio device discovery, PTT/VAD capture, local conversation context, an atomic SQLite budget hard-stop ledger, and an optional on-demand USB YUYV camera capture that activates only when explicitly requested.',
      'Following strict verification standards, the repository cleanly separates implemented and locally tested software stages (Stages A–C, 32 passing mock tests) from features awaiting live Raspberry Pi 5 hardware acceptance (Stages D–E, physical UGREEN audio/Mirfak mic/Defender speaker tests, and wake word / GUI).',
    ],
    engineeringProblem: [
      'Voice assistants on single-board computers frequently break due to shifting ALSA/USB device indices, accidental API spend loops, half-duplex TTS feedback into the microphone, and tangled state across UI and audio threads.',
      'Designing a maintainable Pi 5 assistant requires deterministic single-owner state management, device discovery by hardware name, offline mockable providers so CI tests never burn API credits, local privacy defaults (no raw audio/transcript persistence), and explicit separation of software tests vs physical board acceptance.',
    ],
    techGroups: [
      {
        group: 'Core Software & Safety',
        items: ['Python 3.11', 'Deterministic State Controller', 'Atomic SQLite Budget Ledger', 'store=False Privacy Mode', 'ruff + pytest (32 mock tests)'],
      },
      {
        group: 'Speech & Multimodal Pipeline',
        items: ['Cloud STT (gpt-transcribe)', 'Conversational Responses (gpt-6-luna)', 'Local Piper TTS (ru_RU-dmitri / en_US-kristin)', '5s Follow-Up VAD Window', 'On-Demand YUYV USB Camera'],
      },
      {
        group: 'Embedded Linux / Pi 5',
        items: ['Raspberry Pi 5 (Bookworm ARM64)', 'UGREEN USB Audio Discovery', 'Interactive Terminal PTT', 'Headless systemd + Unix Socket Control', 'Shell Installers & bmo doctor'],
      },
    ],
    architectureSummary:
      'Audio enters via a Mirfak microphone through a named UGREEN USB audio interface using Push-to-Talk or a gated 5-second post-reply VAD window (muted during playback). bmo/core/controller.py tracks operation_id and checks bmo/budget.py (SQLite atomic reservation/actual cost ledger) before calling mockable OpenAI STT/Responses providers (store=False), optionally attaching a single on-demand YUYV camera frame. Replies play locally through SHA-verified RU/EN Piper TTS models to a Defender speaker.',
    architectureDiagramId: 'bmo-voice-assistant',
    architectureInterfaces: [
      { name: 'bmo/core/controller.py', type: 'State Owner', role: 'Single owner of lifecycle states and operation_id across interactive and socket service modes.' },
      { name: 'bmo/budget.py', type: 'SQLite Ledger', role: 'Atomic reserve/reconcile cost guard with local hard stop and bounded 60-min override.' },
      { name: 'bmo/providers/', type: 'Mockable Adapters', role: 'Swappable OpenAI API and local Piper TTS interfaces enabling zero-cost offline testing.' },
      { name: 'bmo control (Unix Socket)', type: 'Service IPC', role: 'Supports stdin-free systemd operation with ptt-start, ptt-stop, cancel, status, and shutdown.' },
    ],
    implementationStages: [
      {
        title: 'Stages A–C: Modular Core, Local TTS & Headless Pipeline',
        status: 'Implemented & Verified Locally (32/32 Tests)',
        tone: 'emerald',
        details: [
          'Built Python 3.11 package, CLI (bmo doctor, run, control, test-audio, test-tts, assets, budget), state machine, mock providers, and atomic SQLite cost ledger.',
          'Implemented UGREEN device lookup by name, interactive PTT, stdin-free Unix socket service mode, and SHA-256-verified RU/EN Piper voice installation.',
          'Passed all local checks (TEST_REPORT.md): ruff clean, 32/32 pytest passing in 0.44 s, shell syntax checks, and secret-pattern scan with zero API spend.',
        ],
      },
      {
        title: 'Stages D–E: Follow-Up VAD & On-Demand YUYV Camera',
        status: 'Software Implemented · Pi Acceptance Pending',
        tone: 'amber',
        details: [
          'Implemented 5-second post-response follow-up VAD listening window (mic muted during TTS) and on-demand USB Realtek YUYV camera capture in code.',
          'Hardware acceptance on Bookworm ARM64 Raspberry Pi 5 (UGREEN 31b2:5075, Mirfak mic, Defender speaker, Realtek camera 0bda:5842) has NOT yet been signed off.',
        ],
      },
      {
        title: 'Wake Word, Waveshare GUI & Soak Testing',
        status: 'Planned / Not Accepted',
        tone: 'slate',
        details: [
          'Wake word detection, Waveshare display GUI, systemd hardware soak testing, and paid 5 RU + 5 EN live cloud turn acceptance remain explicitly pending real Pi hardware trials.',
          'Upstream third-party character assets are excluded from public portfolio display in compliance with THIRD_PARTY.md.',
        ],
      },
    ],
    gallery: [],
    resultsSummary:
      'All 32 automated offline unit and integration tests—including stdin-free Unix socket service control, installer/systemd assertions, and budget guard tests—pass locally without calling paid endpoints. Physical Raspberry Pi 5 audio, camera, and paid live turn tests are explicitly marked pending hardware availability.',
    metrics: [
      { label: 'Offline Automated Tests', value: '32 / 32 Passed', scope: 'pytest -q in 0.44 s on Python 3.11.6 (mock providers, $0 API cost)', tone: 'emerald' },
      { label: 'Static & Shell Checks', value: 'All Clean', scope: 'ruff check, bash -n scripts/*.sh, git diff --check, secret-pattern scan', tone: 'emerald' },
      { label: 'Local Speech Languages', value: 'RU + EN', scope: 'Piper TTS models with enforced SHA-256 checksum verification', tone: 'sky' },
      { label: 'Pi 5 Hardware Acceptance', value: 'Pending', scope: '9 hardware checks explicitly unverified until run on target Pi 5 board', tone: 'amber' },
    ],
    evidenceBoundaryNote:
      'Per TEST_REPORT.md, no Raspberry Pi 5 physical audio, camera, wake-word, or paid API test is claimed as passed. Upstream codebase attribution: brenpoly/be-more-agent (MIT). Third-party BMO visual/audio assets are excluded from this public portfolio per THIRD_PARTY.md.',
    contributionType: 'Individual Project',
    myContribution: [
      'Re-architected the personal prototype from brenpoly/be-more-agent (MIT) into a clean, typed Python 3.11 cloud-hybrid architecture tailored for Raspberry Pi 5.',
      'Engineered the deterministic state controller, atomic SQLite budget guard, mockable provider layer, Unix-socket headless service control, SHA-verified Piper voice installer, 32-test offline suite, and explicit hardware acceptance matrix.',
    ],
    limitations: [
      'Physical hardware checks on Raspberry Pi 5 (UGREEN USB audio, Mirfak mic, Defender speaker, Realtek YUYV camera, USB replug soak test) are pending on-device verification.',
      'Wake word activation and Waveshare GUI are not yet accepted or deployed.',
      'Local SQLite cost tracking acts as a protective hard stop rather than official provider billing.',
      'Intended strictly as a personal non-commercial prototype; upstream character branding carries third-party trademark restrictions.',
    ],
    quickStartCommands: [
      'git clone https://github.com/ravonek/BMO_voiceAssistant.git ~/bmo-cloud && cd ~/bmo-cloud',
      'chmod +x scripts/*.sh start_agent.sh setup.sh && ./scripts/install_bmo_cloud.sh',
      '.venv/bin/bmo doctor && .venv/bin/pytest',
      '.venv/bin/bmo test-audio --seconds 7 && .venv/bin/bmo run --interactive',
    ],
    keyFiles: [
      { path: 'bmo/core/controller.py', purpose: 'Single-owner state machine and operation_id lifecycle coordinator' },
      { path: 'bmo/budget.py', purpose: 'Atomic SQLite reservation/actual cost ledger and safety hard stop' },
      { path: 'bmo/providers/', purpose: 'Mockable OpenAI API and local Piper RU/EN TTS provider interfaces' },
      { path: 'TEST_REPORT.md', purpose: 'Explicit separation of passed offline checks (32/32) vs pending Pi 5 hardware tests' },
      { path: 'THIRD_PARTY.md', purpose: 'Complete license and third-party asset governance register' },
    ],
  },

  {
    slug: 'ultrasonic-servo',
    priority: 6,
    title: 'ROS 2 Ultrasonic Servo Control',
    subtitle: 'Closed-Loop HC-SR04 Sensing, Arduino Uno Serial Bridge & ROS 2 Jazzy Actuation',
    shortDescription:
      'Clean hardware-to-middleware control loop connecting an HC-SR04 ultrasonic sensor and SG90 micro servo on Arduino Uno to two decoupled ROS 2 Jazzy nodes over USB serial with live runtime parameter tuning.',
    categories: ['Robotics', 'Embedded Systems', 'Automation'],
    statusLabel: 'Completed · Tested on Ubuntu 24.04 / ROS 2 Jazzy',
    statusTone: 'emerald',
    ownershipBadge: 'Individual Project (KBTU)',
    repoName: 'supersonic-servo',
    repoUrl: 'https://github.com/ravonek/supersonic-servo',
    defaultBranch: 'main',
    primaryLanguage: 'Python & C++ (Arduino)',
    academicContext: 'KBTU · Actuators, Sensors and Signals · Assignment #02 (Individual)',
    cardImage: 'https://raw.githubusercontent.com/ravonek/supersonic-servo/main/ros2_ultrasonic_servo_project/docs/architecture.png',
    cardImageAlt: 'ROS 2 Jazzy ultrasonic sensor to Arduino Uno to SG90 servo architecture diagram',
    cardImageTag: 'ROS 2 Jazzy · Arduino Uno · Hardware I/O',
    useDiagramCardCover: true,
    technologies: [
      'ROS 2 Jazzy',
      'Python (rclpy)',
      'Arduino Uno (C++)',
      'HC-SR04 Ultrasonic',
      'SG90 Micro Servo',
      'pyserial (115200 baud)',
      'Ubuntu 24.04',
    ],
    quickSpecs: [
      { label: 'Middleware', value: 'ROS 2 Jazzy' },
      { label: 'ROS 2 Nodes', value: '2 Decoupled Nodes' },
      { label: 'Serial Protocol', value: '115200 baud (D:/S:)' },
      { label: 'Default Trigger', value: '≤ 50 cm → 90°' },
    ],
    overview: [
      'ROS 2 Ultrasonic Servo Control is an individual mechatronics and robotics assignment for Actuators, Sensors and Signals that demonstrates clean separation between low-level embedded hardware I/O and high-level ROS 2 decision logic.',
      'An Arduino Uno reads distance measurements from an HC-SR04 ultrasonic sensor and drives an SG90 micro servo, while ROS 2 Jazzy on Ubuntu 24.04 runs two decoupled Python nodes—arduino_bridge and distance_controller—allowing threshold distances and target angles to be reconfigured dynamically via ROS 2 parameters without reflashing firmware.',
    ],
    engineeringProblem: [
      'Embedding control thresholds directly inside microcontroller sketches tightly couples sensing, control logic, and actuation, requiring firmware recompilation for every tuning change and preventing telemetry inspection in a larger robotics stack.',
      'By introducing a lightweight ASCII USB-serial protocol (D:<cm> and S:<deg>) bridged into standard ROS 2 topics, sensor readings and actuator commands become observable, loggable, and dynamically reconfigurable across the ROS graph.',
    ],
    techGroups: [
      {
        group: 'ROS 2 Middleware',
        items: ['ROS 2 Jazzy', 'Ubuntu 24.04', 'rclpy', 'Launch Files', 'Runtime ROS 2 Parameters', 'colcon'],
      },
      {
        group: 'Embedded Hardware & Firmware',
        items: ['Arduino Uno (C++ / .ino)', 'HC-SR04 Ultrasonic Sensor (D6/D7)', 'SG90 Micro Servo (D9)', 'Arduino Servo Library', 'pyserial @ 115200 baud'],
      },
    ],
    architectureSummary:
      'The Arduino Uno triggers the HC-SR04 ultrasonic sensor and streams formatted distance packets (D:61.5) over USB serial at 115200 baud. The arduino_bridge ROS 2 node parses packets and publishes Float32 messages to /distance_cm. The distance_controller node compares distance against its configurable threshold_cm parameter (default 50.0 cm) and publishes Int16 angles (90° near / 0° far) to /servo_angle, which arduino_bridge translates back into S:90 / S:0 commands for the SG90 servo.',
    architectureDiagramId: 'ultrasonic-servo',
    architectureInterfaces: [
      { name: '/distance_cm', type: 'std_msgs/msg/Float32', role: 'Published by arduino_bridge from incoming USB serial D:<cm> frames.' },
      { name: '/servo_angle', type: 'std_msgs/msg/Int16', role: 'Published by distance_controller; translated to S:<deg> serial actuator commands.' },
      { name: 'threshold_cm / near_angle / far_angle', type: 'ROS 2 Parameters', role: 'Reconfigure distance threshold and servo angles at runtime without editing Arduino code.' },
    ],
    implementationStages: [
      {
        title: 'Arduino Uno Firmware & Circuit Wiring',
        status: 'Completed & Documented',
        tone: 'emerald',
        details: [
          'Wired HC-SR04 (VCC 5V, GND, TRIG D7, ECHO D6) and SG90 micro servo (Signal D9, 5V, GND) with explicit power-supply guidance for loaded servos.',
          'Implemented ultrasonic_servo_bridge.ino to stream D:<cm> measurements and parse S:<deg> angle commands at 115200 baud.',
        ],
      },
      {
        title: 'Decoupled ROS 2 Jazzy Package & Launch',
        status: 'Tested on Ubuntu 24.04',
        tone: 'emerald',
        details: [
          'Implemented arduino_bridge.py and distance_controller.py inside the ultrasonic_servo ROS 2 package with a single launch file (ultrasonic_servo.launch.py).',
          'Included a standalone serial diagnostic utility (tools/serial_servo_test.py) to isolate serial/servo hardware checks before starting ROS 2.',
        ],
      },
    ],
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/ravonek/supersonic-servo/main/ros2_ultrasonic_servo_project/docs/architecture.png',
        alt: 'ROS 2 ultrasonic servo system architecture diagram',
        caption: 'System architecture connecting HC-SR04, Arduino Uno, USB Serial, arduino_bridge, distance_controller, and SG90.',
        tag: 'Architecture',
      },
      {
        src: 'https://raw.githubusercontent.com/ravonek/supersonic-servo/main/ros2_ultrasonic_servo_project/docs/wiring.png',
        alt: 'Arduino Uno wiring diagram with HC-SR04 ultrasonic sensor and SG90 micro servo',
        caption: 'Pin-level wiring diagram for Arduino Uno, HC-SR04 (D6/D7), and SG90 micro servo (D9).',
        tag: 'Architecture',
      },
    ],
    resultsSummary:
      'Verified complete closed-loop sensor-to-actuator pipeline on Ubuntu 24.04 with ROS 2 Jazzy: moving an object within 50 cm drives /servo_angle to 90° and rotates the SG90; moving it beyond 50 cm returns the servo to 0°, with live threshold/angle parameter overrides via ros2 run arguments.',
    metrics: [
      { label: 'Default Threshold', value: '≤ 50 cm', scope: 'Drives SG90 to 90° when near, 0° when > 50 cm (runtime-configurable)', tone: 'emerald' },
      { label: 'Serial Link', value: '115200 baud', scope: 'Lightweight ASCII protocol (D:<cm> sensor, S:<deg> command)', tone: 'sky' },
      { label: 'ROS 2 Nodes', value: '2 Nodes', scope: '/arduino_bridge and /distance_controller launched via single launch file', tone: 'emerald' },
      { label: 'Tested OS / ROS', value: 'Ubuntu 24.04', scope: 'Verified on ROS 2 Jazzy with pyserial and Arduino Uno', tone: 'emerald' },
    ],
    evidenceBoundaryNote:
      'Functional closed-loop sensing and actuation behavior is verified on physical hardware with documentation and diagrams in the repository; sensor noise-floor curves and latency histograms were outside the assignment scope.',
    contributionType: 'Individual Project',
    myContribution: [
      'Individually designed, wired, programmed, and documented the full system: Arduino Uno firmware, ROS 2 Jazzy package (arduino_bridge, distance_controller, launch file), standalone serial test tool, wiring/architecture diagrams, and assignment technical report.',
    ],
    limitations: [
      'Simple binary threshold hysteresis-free switching can chatter if an object hovers precisely at 50.0 cm.',
      'Uses USB serial polling rather than micro-ROS or hardware-timed interrupts.',
      'Lightly loaded SG90 uses the Arduino 5V rail for bench demos; heavier loads require an external regulated 5V supply with common GND.',
    ],
    quickStartCommands: [
      'git clone https://github.com/ravonek/supersonic-servo.git && cd supersonic-servo/ros2_ultrasonic_servo_project',
      '# 1. Flash arduino/ultrasonic_servo_bridge/ultrasonic_servo_bridge.ino to Arduino Uno',
      'cd ros2_ws && source /opt/ros/jazzy/setup.bash && colcon build --packages-select ultrasonic_servo',
      'source install/setup.bash && ros2 launch ultrasonic_servo ultrasonic_servo.launch.py',
    ],
    keyFiles: [
      { path: 'ros2_ultrasonic_servo_project/arduino/ultrasonic_servo_bridge/ultrasonic_servo_bridge.ino', purpose: 'Arduino Uno HC-SR04 ranging + SG90 serial bridge firmware' },
      { path: 'ros2_ultrasonic_servo_project/ros2_ws/src/ultrasonic_servo/ultrasonic_servo/arduino_bridge.py', purpose: 'ROS 2 USB-serial publisher (/distance_cm) and subscriber (/servo_angle)' },
      { path: 'ros2_ultrasonic_servo_project/ros2_ws/src/ultrasonic_servo/ultrasonic_servo/distance_controller.py', purpose: 'Parameterized ROS 2 threshold controller node' },
      { path: 'ros2_ultrasonic_servo_project/tools/serial_servo_test.py', purpose: 'Standalone serial diagnostic script to verify Arduino link before ROS 2 launch' },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
