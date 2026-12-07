import { Stage } from '@/types';
import { topic1Stages } from './unit1/topic1Stages';
import { topic2Stages } from './unit1/topic2Stages';
import { topic3Stages } from './unit1/topic3Stages';
import { topic4Stages } from './unit1/topic4Stages';
import { topic5Stages } from './unit1/topic5Stages';

/**
 * Complete FCP Unit-1 Curriculum:
 * 5 Topics x 6 Stages = 30 Interactive, Game-Based & University-Exam Ready Stages
 */
export const cUnit1CustomStages: Stage[] = [
  ...topic1Stages,
  ...topic2Stages,
  ...topic3Stages,
  ...topic4Stages,
  ...topic5Stages
];
