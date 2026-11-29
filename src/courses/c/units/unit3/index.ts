import { Unit, Quiz } from '@/types';

export const cUnit3: Unit = {
  id: 'c-unit-3',
  courseId: 'c',
  unitNumber: 3,
  title: 'Control Flow',
  description: 'Master program decision making, two-way and multi-way branching (Simple If, If-Else, Else-If Ladder, Switch, Goto), entry-controlled and exit-controlled looping constructs (While, Do-While, For), jump statements (Break, Continue), pattern printing, and interactive case studies.',
  estimatedHours: 8.0,
  quizId: 'quiz-c-3',
  published: true,
  topics: [
    {
      id: 'c-u3-t1',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 1,
      title: 'Decision Making: if, if-else, nested if',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u3-t2',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 2,
      title: 'Multi-Way Branching: switch-case',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u3-t3',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 3,
      title: 'Looping Statements: while & do-while',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u3-t4',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 4,
      title: 'Definite Iteration: for loop',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u3-t5',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 5,
      title: 'Jump Statements: break, continue, goto',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    }
  ]
};

export const cUnit3Quiz: Quiz = {
  id: 'quiz-c-3',
  unitId: 'c-unit-3',
  courseId: 'c',
  unitTitle: 'Unit 3: Control Flow',
  title: 'Unit 3 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: []
};
