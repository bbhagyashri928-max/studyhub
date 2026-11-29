import { Unit, Quiz } from '@/types';

export const cUnit4: Unit = {
  id: 'c-unit-4',
  courseId: 'c',
  unitNumber: 4,
  title: 'Arrays and Strings',
  description: 'Master 1D and 2D arrays, compile-time and run-time initialization, matrix arithmetic (addition and multiplication), character arrays, null-terminated strings, safe terminal I/O, string handling functions (<string.h>), and classic string algorithms like palindrome checking.',
  estimatedHours: 8.0,
  quizId: 'quiz-c-4',
  published: true,
  topics: [
    {
      id: 'c-u4-t1',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 1,
      title: 'One-Dimensional Arrays',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u4-t2',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 2,
      title: 'Two-Dimensional & Multi-Dimensional Arrays',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u4-t3',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 3,
      title: 'Character Arrays & String Fundamentals',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u4-t4',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 4,
      title: 'Standard String Library Functions (string.h)',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    },
    {
      id: 'c-u4-t5',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 5,
      title: 'Array Operations: Searching & Sorting',
      summary: '',
      content: {
        definition: '',
        keyConcepts: [],
        quickRevision: []
      }
    }
  ]
};

export const cUnit4Quiz: Quiz = {
  id: 'quiz-c-4',
  unitId: 'c-unit-4',
  courseId: 'c',
  unitTitle: 'Unit 4: Arrays and Strings',
  title: 'Unit 4 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: []
};
