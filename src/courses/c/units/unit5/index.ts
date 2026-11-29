import { Unit, Quiz } from '@/types';

export const cUnit5: Unit = {
  id: 'c-unit-5',
  courseId: 'c',
  unitNumber: 5,
  title: 'User Defined Functions and Structures',
  description: 'Master modular programming through user-defined functions (prototypes, function calls, definitions, the 4 canonical function categories, recursion, and parameter passing) and heterogeneous compound data structures (struct definitions, templates, typedef, member access, whole structure operations, and compile-time initialization).',
  estimatedHours: 8.0,
  quizId: 'quiz-c-5',
  published: true,
  topics: [
    {
      id: 'c-u5-t1',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 1,
      title: 'Function Basics, Declaration, Definition & Calling',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u5-t2',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 2,
      title: 'Parameter Passing: Call by Value vs Call by Reference',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u5-t3',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 3,
      title: 'Recursion & Recursive Functions',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u5-t4',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 4,
      title: 'Structures: Definition, Initialization & Accessing Members',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u5-t5',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 5,
      title: 'Unions, Typedef & Enumerations',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    }
  ]
};

export const cUnit5Quiz: Quiz = {
  id: 'quiz-c-5',
  unitId: 'c-unit-5',
  courseId: 'c',
  unitTitle: 'Unit 5: User Defined Functions and Structures',
  title: 'Unit 5 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: []
};
