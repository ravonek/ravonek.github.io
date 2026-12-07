import type { Project } from '../types/portfolio';

interface ArchitectureDiagramProps {
  id: Project['architectureDiagramId'];
  compact?: boolean;
}

interface BoxSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone: 'accent' | 'neutral' | 'emerald' | 'amber' | 'danger';
}

interface ArrowSpec {
  d: string;
  label?: string;
  lx?: number;
  ly?: number;
  dashed?: boolean;
}

interface DiagramSpec {
  viewBox: string;
  caption: string;
  boxes: BoxSpec[];
  arrows: ArrowSpec[];
}

const DIAGRAMS: Record<Project['architectureDiagramId'], DiagramSpec> = {
  'lexium-agro': {
    viewBox: '0 0 840 310',
    caption: 'Lexium Agro — Fail-Closed Offline Domain Layer, Simulation Bridge & Hardware Gate',
    boxes: [
      { x: 20, y: 36, w: 150, h: 68, title: 'RGB-D Camera', sub: 'RGB + aligned depth', tone: 'neutral' },
      { x: 205, y: 36, w: 165, h: 68, title: 'Perception & TF', sub: 'Pinhole 3D · T_base_tool', tone: 'accent' },
      { x: 405, y: 36, w: 180, h: 68, title: 'Constrained Planner', sub: 'Approach · Grasp · Transfer', tone: 'accent' },
      { x: 620, y: 36, w: 195, h: 68, title: 'Sorting FSM & Gripper', sub: '4-Finger · Red/Green/Reject', tone: 'emerald' },
      { x: 20, y: 185, w: 225, h: 74, title: 'Safety Monitor + E-Stop', sub: 'Latched faults · Fail-closed gate', tone: 'amber' },
      { x: 280, y: 185, w: 245, h: 74, title: 'Isaac Sim / Lab + ROS 2', sub: 'PhysX forces · Jazzy planned', tone: 'accent' },
      { x: 560, y: 185, w: 255, h: 74, title: 'Physical Lexium Backend', sub: 'DISABLED (HardwareAccessDenied)', tone: 'danger' },
    ],
    arrows: [
      { d: 'M170 70 H205' },
      { d: 'M370 70 H405' },
      { d: 'M585 70 H620' },
      { d: 'M132 185 V138 H495 V104', dashed: true, label: 'gates', lx: 250, ly: 132 },
      { d: 'M402 185 V104', label: 'sim state', lx: 408, ly: 156 },
      { d: 'M715 104 V185', dashed: true, label: 'blocked', lx: 722, ly: 152 },
    ],
  },
  'ugv-rover': {
    viewBox: '0 0 840 300',
    caption: 'UGV + Manipulator — NVIDIA Isaac Sim OmniGraph Digital Twin ↔ ROS 2 Humble & Nav2',
    boxes: [
      { x: 20, y: 30, w: 230, h: 74, title: 'NVIDIA Isaac Sim', sub: 'navigation.usd · UGV + RoArm', tone: 'accent' },
      { x: 295, y: 30, w: 245, h: 74, title: 'OmniGraph ROS 2 Bridges', sub: '/scan · /tf · /odom_sim · Twist', tone: 'accent' },
      { x: 585, y: 30, w: 230, h: 74, title: 'Nav2 Stack & RViz2', sub: 'AMCL · Map · /navigate_to_pose', tone: 'emerald' },
      { x: 20, y: 180, w: 215, h: 74, title: 'Color Vision Node', sub: 'camera2.py → /colors', tone: 'neutral' },
      { x: 275, y: 180, w: 265, h: 74, title: 'ugv_rover Mission + Sync', sub: 'ColorGoalNavigator · sim_real_sync', tone: 'amber' },
      { x: 585, y: 180, w: 230, h: 74, title: 'RoArm M2-S (4-DOF)', sub: '/goal_done → /joint_command', tone: 'emerald' },
    ],
    arrows: [
      { d: 'M250 67 H295' },
      { d: 'M540 67 H585' },
      { d: 'M235 217 H275', label: '/colors', lx: 242, ly: 208 },
      { d: 'M407 180 V140 H700 V104', label: 'goals & /odom', lx: 500, ly: 134 },
      { d: 'M540 217 H585', label: '/goal_done', lx: 543, ly: 208 },
      { d: 'M407 104 V180', dashed: true, label: '/cmd_vel_sim', lx: 318, ly: 148 },
    ],
  },
  'quadruped-spider': {
    viewBox: '0 0 840 290',
    caption: '12-DOF Quadruped Spider — Shared CAD/URDF Pipeline Across Isaac Sim & Raspberry Pi Pico W',
    boxes: [
      { x: 20, y: 36, w: 195, h: 72, title: 'CAD & URDF / Xacro', sub: '4×3-DOF STL · paukrobot', tone: 'neutral' },
      { x: 260, y: 36, w: 255, h: 72, title: 'NVIDIA Isaac Sim (USD)', sub: 'PhysX gravity · PD stiffness/damping', tone: 'accent' },
      { x: 560, y: 36, w: 255, h: 72, title: 'Trot Gait Keyframes', sub: 'Lift → Swing → Place → Pull', tone: 'emerald' },
      { x: 20, y: 175, w: 265, h: 74, title: 'Raspberry Pi Pico W', sub: 'MicroPython · Calibration & Mirror', tone: 'accent' },
      { x: 335, y: 175, w: 225, h: 74, title: '50 Hz PWM Driver', sub: '12× Servo channels + 5–6V rail', tone: 'amber' },
      { x: 605, y: 175, w: 210, h: 74, title: '4 Legs × 3 DOF', sub: 'FL · FR · BL · BR (Coxa/Femur/Tibia)', tone: 'emerald' },
    ],
    arrows: [
      { d: 'M215 72 H260', label: 'USD', lx: 225, ly: 63 },
      { d: 'M515 72 H560', label: 'tune', lx: 525, ly: 63 },
      { d: 'M687 108 V142 H152 V175', dashed: true, label: 'validated gait params', lx: 350, ly: 136 },
      { d: 'M285 212 H335' },
      { d: 'M560 212 H605' },
    ],
  },
  'traffic-sign-detection': {
    viewBox: '0 0 840 290',
    caption: 'Traffic Sign Detection — Hash-Grouped Split, Single-Variable hsv_v Study & Locked Test Eval',
    boxes: [
      { x: 20, y: 36, w: 190, h: 72, title: 'PASCAL VOC Dataset', sub: '877 imgs · 1,244 objects', tone: 'neutral' },
      { x: 248, y: 36, w: 245, h: 72, title: 'Audit & Hash Grouping', sub: 'SHA-256 + pHash (d ≤ 4 · seed 42)', tone: 'accent' },
      { x: 530, y: 36, w: 290, h: 72, title: 'Controlled YOLO11n Runs', sub: 'hsv_v=0.00 vs hsv_v=0.35 (512px)', tone: 'accent' },
      { x: 20, y: 175, w: 245, h: 74, title: 'Validation Selection', sub: '0.9184 mAP@0.50 → brightness_035', tone: 'amber' },
      { x: 305, y: 175, w: 245, h: 74, title: 'Locked Test Set (178)', sub: 'P 0.9315 · R 0.8717 · mAP 0.9183', tone: 'emerald' },
      { x: 590, y: 175, w: 230, h: 74, title: 'Failure Review & Demo', sub: '3 audited cases + 15s MP4', tone: 'neutral' },
    ],
    arrows: [
      { d: 'M210 72 H248' },
      { d: 'M493 72 H530' },
      { d: 'M675 108 V142 H142 V175', label: 'val split (140)', lx: 360, ly: 136 },
      { d: 'M265 212 H305', label: 'final_best.pt', lx: 258, ly: 268 },
      { d: 'M550 212 H590' },
    ],
  },
  'bmo-voice-assistant': {
    viewBox: '0 0 840 305',
    caption: 'BMO Cloud Prototype — Modular Raspberry Pi 5 Audio, SQLite Budget Guard & Local Piper TTS',
    boxes: [
      { x: 16, y: 32, w: 196, h: 72, title: 'Audio + Camera I/O', sub: 'UGREEN / Mirfak · YUYV', tone: 'neutral' },
      { x: 242, y: 32, w: 194, h: 72, title: 'Core Controller', sub: 'State Machine · op_id', tone: 'accent' },
      { x: 466, y: 32, w: 194, h: 72, title: 'Cloud STT + LLM', sub: 'gpt-transcribe · store=False', tone: 'accent' },
      { x: 690, y: 32, w: 134, h: 72, title: 'Piper TTS', sub: 'Local RU / EN', tone: 'emerald' },
      { x: 16, y: 185, w: 236, h: 74, title: 'SQLite Budget Ledger', sub: 'Atomic reserve · Hard stop', tone: 'amber' },
      { x: 292, y: 185, w: 248, h: 74, title: 'CLI & Unix Socket IPC', sub: 'Interactive PTT · systemd', tone: 'neutral' },
      { x: 580, y: 185, w: 244, h: 74, title: 'Verification Boundary', sub: '32 Mock Tests OK · Pi Pending', tone: 'amber' },
    ],
    arrows: [
      { d: 'M212 68 H242' },
      { d: 'M436 68 H466' },
      { d: 'M660 68 H690' },
      { d: 'M134 185 V138 H339 V104', dashed: true, label: 'budget check', lx: 165, ly: 132 },
      { d: 'M416 185 V104', label: 'ptt / cancel', lx: 424, ly: 152 },
      { d: 'M757 104 V142 H520', dashed: true, label: 'Defender speaker', lx: 605, ly: 136 },
    ],
  },
  'ultrasonic-servo': {
    viewBox: '0 0 840 270',
    caption: 'ROS 2 Ultrasonic Servo — Closed-Loop HC-SR04 → Arduino Uno → ROS 2 Jazzy → SG90 Servo',
    boxes: [
      { x: 20, y: 40, w: 165, h: 74, title: 'HC-SR04 Sensor', sub: 'TRIG D7 · ECHO D6', tone: 'neutral' },
      { x: 225, y: 40, w: 185, h: 74, title: 'Arduino Uno (.ino)', sub: 'USB Serial @ 115200', tone: 'accent' },
      { x: 455, y: 40, w: 170, h: 74, title: 'arduino_bridge', sub: 'ROS 2 Jazzy Node', tone: 'accent' },
      { x: 665, y: 40, w: 155, h: 74, title: 'distance_controller', sub: 'threshold_cm = 50', tone: 'emerald' },
      { x: 225, y: 168, w: 185, h: 68, title: 'SG90 Micro Servo', sub: 'Signal D9 · 90° / 0°', tone: 'emerald' },
      { x: 455, y: 168, w: 365, h: 68, title: 'Live ROS 2 Parameter Control', sub: 'threshold_cm · near_angle · far_angle (no reflash)', tone: 'amber' },
    ],
    arrows: [
      { d: 'M185 77 H225' },
      { d: 'M410 66 H455', label: 'D:61.5', lx: 413, ly: 56 },
      { d: 'M455 88 H410', label: 'S:90', lx: 420, ly: 106 },
      { d: 'M625 66 H665', label: '/distance_cm', lx: 612, ly: 28 },
      { d: 'M665 92 H625', label: '/servo_angle', lx: 614, ly: 132 },
      { d: 'M317 114 V168', label: 'PWM', lx: 324, ly: 146 },
      { d: 'M742 168 V114', dashed: true },
    ],
  },
};

function getToneClasses(tone: BoxSpec['tone']) {
  switch (tone) {
    case 'accent':
      return {
        fill: 'fill-sky-500/12',
        stroke: 'stroke-sky-400/55',
        title: 'fill-[var(--text-primary)]',
        sub: 'fill-sky-600 dark:fill-sky-300',
      };
    case 'emerald':
      return {
        fill: 'fill-emerald-500/12',
        stroke: 'stroke-emerald-500/50',
        title: 'fill-[var(--text-primary)]',
        sub: 'fill-emerald-700 dark:fill-emerald-300',
      };
    case 'amber':
      return {
        fill: 'fill-amber-500/12',
        stroke: 'stroke-amber-500/50',
        title: 'fill-[var(--text-primary)]',
        sub: 'fill-amber-700 dark:fill-amber-300',
      };
    case 'danger':
      return {
        fill: 'fill-rose-500/12',
        stroke: 'stroke-rose-500/55',
        title: 'fill-[var(--text-primary)]',
        sub: 'fill-rose-600 dark:fill-rose-300',
      };
    default:
      return {
        fill: 'fill-[var(--bg-surface-elevated)]',
        stroke: 'stroke-[var(--border-strong)]',
        title: 'fill-[var(--text-primary)]',
        sub: 'fill-[var(--text-muted)]',
      };
  }
}

export function ArchitectureDiagram({ id, compact = false }: ArchitectureDiagramProps) {
  const spec = DIAGRAMS[id];
  const markerId = `arrow-${id}-${compact ? 'sm' : 'lg'}`;

  return (
    <figure
      className={
        compact
          ? 'flex h-full w-full flex-col justify-center bg-[var(--bg-code)] p-3.5'
          : 'overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-4 sm:p-6'
      }
    >
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={spec.viewBox}
          role="img"
          aria-label={spec.caption}
          className={compact ? 'h-auto w-full' : 'mx-auto h-auto min-w-[600px] w-full max-w-4xl'}
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-sky-400/80" />
            </marker>
          </defs>

          {/* Subtle blueprint background */}
          <rect
            x="0"
            y="0"
            width="840"
            height="310"
            fill="none"
            className="stroke-none"
          />

          {/* Connections */}
          {spec.arrows.map((arrow, i) => (
            <g key={i}>
              <path
                d={arrow.d}
                fill="none"
                strokeWidth="2"
                strokeDasharray={arrow.dashed ? '5 4' : undefined}
                markerEnd={`url(#${markerId})`}
                className={arrow.dashed ? 'stroke-amber-400/75' : 'stroke-sky-400/75'}
              />
              {arrow.label && arrow.lx !== undefined && arrow.ly !== undefined && (
                <text
                  x={arrow.lx}
                  y={arrow.ly}
                  className="font-mono-tech fill-[var(--text-muted)] text-[10.5px] font-medium"
                >
                  {arrow.label}
                </text>
              )}
            </g>
          ))}

          {/* Blocks */}
          {spec.boxes.map((box, i) => {
            const cls = getToneClasses(box.tone);
            return (
              <g key={i}>
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  rx="11"
                  strokeWidth="1.5"
                  className={`${cls.fill} ${cls.stroke}`}
                />
                <text
                  x={box.x + box.w / 2}
                  y={box.y + box.h / 2 - 5}
                  textAnchor="middle"
                  className={`font-display text-[13px] font-semibold ${cls.title}`}
                >
                  {box.title}
                </text>
                <text
                  x={box.x + box.w / 2}
                  y={box.y + box.h / 2 + 14}
                  textAnchor="middle"
                  className={`font-mono-tech text-[10.5px] ${cls.sub}`}
                >
                  {box.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {!compact && (
        <figcaption className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-center text-xs text-[var(--text-muted)]">
          {spec.caption}
        </figcaption>
      )}
    </figure>
  );
}
