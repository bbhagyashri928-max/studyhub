export type StageId = 1 | 2 | 3 | 4 | 5 | 6;

export interface StageScore {
  stars: number;
  xp: number;
  completedAt: string;
}

export interface LogicKingdomGameState {
  unlockedStage: StageId;
  completedStages: StageId[];
  stageScores: Record<number, StageScore>;
  totalXp: number;
  earnedBadges: string[];
}

export interface StageInfo {
  id: StageId;
  title: string;
  theme: string;
  badge: string;
  badgeIcon: string;
  desc: string;
  puzzlesCount: number;
  color: string;
}

export const STAGES_CONFIG: StageInfo[] = [
  {
    id: 1,
    title: 'Stage 1 – Algorithm Explorer',
    theme: 'Discover the foundation of program design and algorithm characteristics',
    badge: 'Algorithm Explorer',
    badgeIcon: '🧭',
    desc: 'Master the definition of algorithms and the 5 essential characteristics: Finiteness, Definiteness, Effectiveness, Generality, and Input/Output.',
    puzzlesCount: 4,
    color: '#059669', // Emerald
  },
  {
    id: 2,
    title: 'Stage 2 – Algorithm Architect',
    theme: 'Build correct algorithms step-by-step and master variable swapping',
    badge: 'Algorithm Architect',
    badgeIcon: '📐',
    desc: 'Sequence addition steps, find missing instructions, and operate the interactive Swap Machine using temporary variables.',
    puzzlesCount: 4,
    color: '#0284C7', // Sky / Cyan
  },
  {
    id: 3,
    title: 'Stage 3 – Symbol Master',
    theme: 'Discover the visual language of flowchart symbols',
    badge: 'Symbol Master',
    badgeIcon: '💠',
    desc: 'Master all 6 standard flowchart symbols: Terminal Oval, I/O Parallelogram, Process Rectangle, Decision Diamond, Connector Circle, and Flow Line.',
    puzzlesCount: 4,
    color: '#7C3AED', // Royal Purple
  },
  {
    id: 4,
    title: 'Stage 4 – Flow Builder',
    theme: 'Construct your first graphical flowchart and trace execution',
    badge: 'Flow Builder',
    badgeIcon: '⚡',
    desc: 'Build the Area of a Circle flowchart, assemble mathematical formulas, and step through input values (R = 5).',
    puzzlesCount: 4,
    color: '#D97706', // Muted Gold / Amber
  },
  {
    id: 5,
    title: 'Stage 5 – Decision Detective',
    theme: 'Master conditional branching, True/False gates, and multi-way decisions',
    badge: 'Decision Detective',
    badgeIcon: '🔍',
    desc: 'Traverse the Yes/No Diamond gates, test Even vs Odd numbers, repair inverted branches, and find the largest of three numbers.',
    puzzlesCount: 4,
    color: '#DC2626', // Crimson / Coral
  },
  {
    id: 6,
    title: 'Stage 6 – Logic Champion',
    theme: 'Complete the grand finale mission and earn the crown of logic',
    badge: 'Master of Algorithms & Flowcharts',
    badgeIcon: '👑',
    desc: 'Convert algorithms to diagrams, hunt down 3 subtle logic bugs, execute the full Addition Mission with live inputs, and pass the Master Test.',
    puzzlesCount: 4,
    color: '#047857', // Deep Emerald
  },
];
