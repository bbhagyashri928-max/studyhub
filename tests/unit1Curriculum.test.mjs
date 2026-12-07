import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createServer } from 'vite';

describe('Unit 1 Gamified Curriculum Integrity', () => {
  let viteServer;
  let cUnit1;
  let cUnit1Quiz;
  let cUnit1CustomStages;

  before(async () => {
    viteServer = await createServer({
      root: path.resolve(process.cwd()),
      logLevel: 'silent',
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
    });

    const unitMod = await viteServer.ssrLoadModule('/src/courses/c/units/unit1/index.ts');
    const stagesMod = await viteServer.ssrLoadModule('/src/services/cUnit1Stages.ts');

    cUnit1 = unitMod.cUnit1;
    cUnit1Quiz = unitMod.cUnit1Quiz;
    cUnit1CustomStages = stagesMod.cUnit1CustomStages;
  });

  after(async () => {
    if (viteServer) {
      await viteServer.close();
    }
  });

  it('defines exactly 5 Unit 1 topics and comprehensive Unit 1 quiz', () => {
    assert.equal(cUnit1.id, 'c-unit-1');
    assert.equal(cUnit1.topics.length, 5);
    assert.deepEqual(
      cUnit1.topics.map((t) => t.id),
      ['c-u1-t1', 'c-u1-t2', 'c-u1-t3', 'c-u1-t4', 'c-u1-t5']
    );
    assert.ok(Array.isArray(cUnit1Quiz.questions) && cUnit1Quiz.questions.length >= 10);
  });

  it('defines exactly 30 stages (6 sequential stages inside each of the 5 topics)', () => {
    assert.equal(cUnit1CustomStages.length, 30);

    for (const topic of cUnit1.topics) {
      const topicStages = cUnit1CustomStages
        .filter((s) => s.topicId === topic.id)
        .sort((a, b) => a.stageNumber - b.stageNumber);

      assert.equal(topicStages.length, 6, `Expected 6 stages in ${topic.id}`);
      assert.deepEqual(
        topicStages.map((s) => s.stageNumber),
        [1, 2, 3, 4, 5, 6],
        `Stage numbers must be 1..6 for ${topic.id}`
      );
    }
  });

  it('every Unit 1 stage contains all 7 interactive & exam-prep sections plus Boss Challenge', () => {
    const allowedGameTypes = new Set([
      'sequence',
      'flowchart-builder',
      'timeline',
      'matching',
      'memory-cards',
      'classify',
      'mistake-finder',
      'predict-output',
    ]);

    for (const stage of cUnit1CustomStages) {
      assert.equal(stage.courseId, 'c');
      assert.equal(stage.unitId, 'c-unit-1');
      assert.ok(stage.title && stage.title.length > 2, `${stage.id} needs title`);
      assert.equal(stage.xpReward ?? 100, 100, `${stage.id} xpReward should be 100`);
      assert.ok((stage.passingScorePercent ?? 60) >= 50, `${stage.id} passingScorePercent invalid`);

      const c = stage.content;
      assert.ok(c.storyIntro?.title && c.storyIntro?.scenario && c.storyIntro?.missionGoal, `${stage.id} missing storyIntro`);
      assert.ok(c.textbookNotes?.definition && (c.textbookNotes?.keyPoints?.length || 0) >= 2, `${stage.id} missing textbookNotes`);
      assert.ok(c.visualDemo?.title && (c.visualDemo?.steps?.length || 0) >= 2, `${stage.id} missing visualDemo`);
      assert.ok(c.gameConfig && allowedGameTypes.has(c.gameConfig.mode), `${stage.id} invalid gameConfig`);

      assert.ok(Array.isArray(c.practiceQuestions) && c.practiceQuestions.length >= 3, `${stage.id} needs >=3 practiceQuestions`);
      const diffs = new Set(c.practiceQuestions.map((q) => q.difficulty));
      assert.ok(diffs.has('Easy') && diffs.has('Medium') && diffs.has('Difficult'), `${stage.id} needs Easy/Medium/Difficult questions`);
      for (const pq of c.practiceQuestions) {
        assert.ok(pq.hint && pq.explanation, `${stage.id} practice ${pq.id} needs hint + explanation`);
        assert.ok(pq.correctIndex >= 0 && pq.correctIndex < pq.options.length, `${stage.id} practice ${pq.id} invalid correctIndex`);
      }

      const examTotal =
        (c.examNotes?.marks1Questions?.length || 0) +
        (c.examNotes?.marks2Questions?.length || 0) +
        (c.examNotes?.marks4Questions?.length || 0) +
        (c.examNotes?.marks6Questions?.length || 0);
      assert.ok(examTotal >= 2, `${stage.id} missing examNotes questions`);
      assert.ok(c.mockExam?.questions?.length >= 3, `${stage.id} mockExam needs >=3 boss questions`);
      for (const mq of c.mockExam.questions) {
        assert.ok(Array.isArray(mq.options) && mq.options.includes(mq.correctAnswer), `${stage.id} boss ${mq.id} invalid correctAnswer`);
      }
    }
  });

  it('includes required textbook concepts in Topic 4 and Topic 5 (typedef, enum, derived types, storage classes, const, volatile)', () => {
    const topic4Text = JSON.stringify(cUnit1CustomStages.filter((s) => s.topicId === 'c-u1-t4')).toLowerCase();
    assert.ok(topic4Text.includes('typedef'), 'Topic 4 must cover typedef');
    assert.ok(topic4Text.includes('enum'), 'Topic 4 must cover enum');
    assert.ok(topic4Text.includes('pointer') && topic4Text.includes('array') && topic4Text.includes('structure'), 'Topic 4 must cover derived data types');
    assert.ok(topic4Text.includes('#define'), 'Topic 4 must cover symbolic constants (#define)');

    const topic5Text = JSON.stringify(cUnit1CustomStages.filter((s) => s.topicId === 'c-u1-t5')).toLowerCase();
    for (const kw of ['auto', 'register', 'static', 'extern', 'const', 'volatile']) {
      assert.ok(topic5Text.includes(kw), `Topic 5 must cover ${kw}`);
    }
  });
});
