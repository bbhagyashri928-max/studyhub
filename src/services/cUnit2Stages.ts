import { Stage } from '@/types';
import { topic1Stages } from './unit2/topic1Stages';
import { topic2Stages } from './unit2/topic2Stages';
import { topic3Stages } from './unit2/topic3Stages';
import { topic4Stages } from './unit2/topic4Stages';
import { topic5Stages } from './unit2/topic5Stages';

export const cUnit2CustomStages: Stage[] = [
  ...topic1Stages,
  ...topic2Stages,
  ...topic3Stages,
  ...topic4Stages,
  ...topic5Stages,
];
