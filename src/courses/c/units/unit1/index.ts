import { Unit, Quiz } from '@/types';

export const cUnit1: Unit = {
  id: 'c-unit-1',
  courseId: 'c',
  unitNumber: 1,
  title: 'Introduction to Program Planning & C Programming',
  description: 'Master the fundamentals of problem solving with algorithms and flowcharts, explore C history, tokens, 32 keywords, identifiers, constants, variables, data types, storage classes, and variable modifiers.',
  estimatedHours: 6.0,
  quizId: 'quiz-c-1',
  published: true,
  topics: [
    {
      id: 'c-u1-t1',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 1,
      title: 'Program Design Tools: Algorithms & Flowcharts',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u1-t2',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 2,
      title: 'History & Structure of C Program',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u1-t3',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 3,
      title: 'C Tokens, Keywords & Identifiers',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u1-t4',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 4,
      title: 'Constants, Variables & Basic Data Types',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u1-t5',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 5,
      title: 'Storage Classes & Variable Modifiers',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    }
  ]
};

export const cUnit1Quiz: Quiz = {
  id: 'quiz-c-1',
  unitId: 'c-unit-1',
  courseId: 'c',
  unitTitle: 'Unit 1: Introduction to Program Planning & C Programming',
  title: 'Unit 1 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: []
};
