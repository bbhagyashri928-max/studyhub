import { Unit, Quiz } from '@/types';

export const cUnit2: Unit = {
  id: 'c-unit-2',
  courseId: 'c',
  unitNumber: 2,
  title: 'Operators and Expressions',
  description: 'Master all 8 categories of C operators, algebraic expression translation, two-pass evaluation, the 15-level precedence hierarchy with PUMA\'S REBL TAC, standard <math.h> functions, and quadratic equation solving.',
  estimatedHours: 6.0,
  quizId: 'quiz-c-2',
  published: true,
  topics: [
    {
      id: 'c-u2-t1',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 1,
      title: 'Arithmetic, Assignment, Increment & Decrement Operators',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u2-t2',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 2,
      title: 'Relational & Logical Operators',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u2-t3',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 3,
      title: 'Bitwise & Conditional (Ternary) Operators',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u2-t4',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 4,
      title: 'Special Operators (sizeof, comma, address)',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u2-t5',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 5,
      title: 'Operator Precedence, Associativity & Type Conversions',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    }
  ]
};

export const cUnit2Quiz: Quiz = {
  id: 'quiz-c-2',
  unitId: 'c-unit-2',
  courseId: 'c',
  unitTitle: 'Unit 2: Operators and Expressions',
  title: 'Unit 2 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: []
};
