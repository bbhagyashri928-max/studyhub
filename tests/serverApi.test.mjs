import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createApiHandler } from '../server/app.mjs';
import { resetDatabaseForTests } from '../server/db.mjs';

function extractCookie(setCookieHeader) {
  if (!setCookieHeader) return '';
  const raw = Array.isArray(setCookieHeader) ? setCookieHeader[0] : setCookieHeader;
  return String(raw).split(';')[0];
}

async function apiCall(handler, pathname, { method = 'GET', body, cookie = '' } = {}) {
  const req = new EventEmitter();
  req.url = pathname;
  req.method = method;
  req.headers = {};
  if (cookie) req.headers.cookie = cookie;

  const payloadStr = body !== undefined ? JSON.stringify(body) : '';
  if (body !== undefined) {
    req.headers['content-type'] = 'application/json';
  }

  let statusCode = 200;
  let headers = {};
  const chunks = [];

  const res = {
    writeHead(code, hdrs = {}) {
      statusCode = code;
      headers = hdrs;
      return res;
    },
    end(chunk) {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
    },
  };

  const handlerPromise = handler(req, res);
  if (payloadStr) {
    req.emit('data', Buffer.from(payloadStr));
  }
  req.emit('end');

  const handled = await handlerPromise;
  assert.equal(handled, true, `Expected handler to handle ${method} ${pathname}`);

  const rawBody = Buffer.concat(chunks).toString('utf8');
  const data = rawBody ? JSON.parse(rawBody) : null;
  const setCookie = headers['Set-Cookie'] || headers['set-cookie'];
  return { status: statusCode, data, cookie: extractCookie(setCookie) };
}

describe('CodeViva Gamified Stage & Admin Backend APIs (SQLite Mode)', () => {
  let tempDir;
  let handler;
  let adminCookie = '';
  let studentCookie = '';
  let createdStudentId = '';

  before(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codeviva-test-'));
    process.env.CODEVIVA_DATA_DIR = tempDir;
    resetDatabaseForTests();
    handler = createApiHandler();
  });

  after(() => {
    resetDatabaseForTests();
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
    delete process.env.CODEVIVA_DATA_DIR;
  });

  it('logs in seeded admin, creates a student account, and logs in student', async () => {
    const adminLogin = await apiCall(handler, '/api/auth/login', {
      method: 'POST',
      body: { email: 'admin2026@gmail.com', credential: '2026' },
    });
    assert.equal(adminLogin.status, 200);
    assert.equal(adminLogin.data.user.role, 'ADMIN');
    adminCookie = adminLogin.cookie;
    assert.ok(adminCookie.includes('='));

    const createRes = await apiCall(handler, '/api/admin/students', {
      method: 'POST',
      cookie: adminCookie,
      body: {
        fullName: 'Aarav Kulkarni',
        email: 'aarav.unit1@codeviva.edu',
        rollNumber: 'CV-2026-101',
        division: 'Div A',
        status: 'ACTIVE',
      },
    });
    assert.equal(createRes.status, 201);
    assert.equal(createRes.data.student.division, 'Div A');
    createdStudentId = createRes.data.student.id;
    assert.ok(createdStudentId);

    const filterMatch = await apiCall(handler, '/api/admin/students?division=Div%20A', {
      method: 'GET',
      cookie: adminCookie,
    });
    assert.equal(filterMatch.status, 200);
    assert.equal(filterMatch.data.students.length, 1);

    const filterMiss = await apiCall(handler, '/api/admin/students?division=Div%20B', {
      method: 'GET',
      cookie: adminCookie,
    });
    assert.equal(filterMiss.status, 200);
    assert.equal(filterMiss.data.students.length, 0);

    const updateDivRes = await apiCall(handler, `/api/admin/students/${createdStudentId}`, {
      method: 'PATCH',
      cookie: adminCookie,
      body: { division: 'Div B' },
    });
    assert.equal(updateDivRes.status, 200);
    assert.equal(updateDivRes.data.student.division, 'Div B');

    const stuLogin = await apiCall(handler, '/api/auth/login', {
      method: 'POST',
      body: { email: 'aarav.unit1@codeviva.edu', credential: 'CV-2026-101' },
    });
    assert.equal(stuLogin.status, 200);
    assert.equal(stuLogin.data.user.role, 'STUDENT');
    studentCookie = stuLogin.cookie;
  });

  it('awards 20 XP once per stage activity and blocks duplicate XP farming', async () => {
    const first = await apiCall(handler, '/api/student/stage-activity', {
      method: 'POST',
      cookie: studentCookie,
      body: {
        courseId: 'c',
        unitId: 'c-unit-1',
        topicId: 'c-u1-t1',
        stageId: 'c-u1-t1-s1',
        activityKey: 'concept',
        sectionXp: 20,
        passed: true,
        score: 1,
        maxScore: 1,
      },
    });
    assert.equal(first.status, 200);
    assert.equal(first.data.awardedXp, 20);
    assert.equal(first.data.alreadyClaimed, false);

    // Repeat submission for same activityKey -> must NOT award extra XP
    const duplicate = await apiCall(handler, '/api/student/stage-activity', {
      method: 'POST',
      cookie: studentCookie,
      body: {
        courseId: 'c',
        unitId: 'c-unit-1',
        topicId: 'c-u1-t1',
        stageId: 'c-u1-t1-s1',
        activityKey: 'concept',
        sectionXp: 20,
        passed: true,
        score: 1,
        maxScore: 1,
      },
    });
    assert.equal(duplicate.status, 200);
    assert.equal(duplicate.data.awardedXp, 0);
    assert.equal(duplicate.data.alreadyClaimed, true);
  });

  it('requires passing Boss Challenge to complete a stage and unlocks first_stage_clear badge', async () => {
    const failedBoss = await apiCall(handler, '/api/student/stage-activity', {
      method: 'POST',
      cookie: studentCookie,
      body: {
        courseId: 'c',
        unitId: 'c-unit-1',
        topicId: 'c-u1-t1',
        stageId: 'c-u1-t1-s1',
        activityKey: 'boss',
        sectionXp: 20,
        passed: false,
        score: 1,
        maxScore: 5,
      },
    });
    assert.equal(failedBoss.status, 200);
    assert.equal(failedBoss.data.awardedXp, 0);
    assert.equal(failedBoss.data.stageProgress.status, 'IN_PROGRESS');
    assert.equal(failedBoss.data.newBadges.length, 0);

    const passedBoss = await apiCall(handler, '/api/student/stage-activity', {
      method: 'POST',
      cookie: studentCookie,
      body: {
        courseId: 'c',
        unitId: 'c-unit-1',
        topicId: 'c-u1-t1',
        stageId: 'c-u1-t1-s1',
        activityKey: 'boss',
        sectionXp: 20,
        passed: true,
        score: 5,
        maxScore: 5,
      },
    });
    assert.equal(passedBoss.status, 200);
    assert.equal(passedBoss.data.awardedXp, 20);
    assert.equal(passedBoss.data.stageProgress.status, 'COMPLETED');
    assert.ok(passedBoss.data.newBadges.some((b) => b.badgeCode === 'first_stage_clear'));
  });

  it('grants topic mastery bonus (+50 XP) and Unit 1 certificate (+200 XP) upon clearing all 30 stages', async () => {
    let sawTopicBonus = false;
    let sawUnit1Cert = false;

    for (let t = 1; t <= 5; t++) {
      const topicId = `c-u1-t${t}`;
      for (let s = 1; s <= 6; s++) {
        const stageId = `c-u1-t${t}-s${s}`;
        for (const key of ['concept', 'activity', 'practice', 'exam', 'boss']) {
          const res = await apiCall(handler, '/api/student/stage-activity', {
            method: 'POST',
            cookie: studentCookie,
            body: {
              courseId: 'c',
              unitId: 'c-unit-1',
              topicId,
              stageId,
              activityKey: key,
              sectionXp: 20,
              passed: true,
              score: 4,
              maxScore: 4,
            },
          });
          assert.equal(res.status, 200);
          if (res.data.newBadges.some((b) => b.badgeCode === 'topic_master_c-u1-t1')) {
            sawTopicBonus = true;
          }
          if (res.data.newBadges.some((b) => b.badgeCode === 'unit1_certificate')) {
            sawUnit1Cert = true;
          }
        }
      }
    }

    assert.equal(sawTopicBonus, true, 'Expected topic mastery badge on 6 completed stages');
    assert.equal(sawUnit1Cert, true, 'Expected Unit 1 certificate badge on 30 completed stages');

    const stateRes = await apiCall(handler, '/api/student/gamified-state', {
      method: 'GET',
      cookie: studentCookie,
    });
    assert.equal(stateRes.status, 200);
    const completedUnit1 = stateRes.data.stageProgress.filter(
      (s) => s.unitId === 'c-unit-1' && s.status === 'COMPLETED'
    ).length;
    assert.equal(completedUnit1, 30);
    assert.equal(stateRes.data.totalXp, 3450);

    const lbRes = await apiCall(handler, '/api/leaderboard', {
      method: 'GET',
      cookie: studentCookie,
    });
    assert.equal(lbRes.status, 200);
    assert.ok(Array.isArray(lbRes.data.entries) && lbRes.data.entries.length >= 1);
    const meOnBoard = lbRes.data.entries.find((r) => r.id === createdStudentId);
    assert.ok(meOnBoard);
    assert.equal(meOnBoard.xp, 3450);
    assert.equal(meOnBoard.completedStages, 30);
    assert.equal(meOnBoard.isCurrentUser, true);
  });

  it('supports admin stage config, sequential lock toggle, and live Unit 1 analytics', async () => {
    const cfgRes = await apiCall(handler, '/api/admin/stage-config', {
      method: 'PUT',
      cookie: adminCookie,
      body: {
        stageId: 'c-u1-t2-s1',
        topicId: 'c-u1-t2',
        unitId: 'c-unit-1',
        courseId: 'c',
        stageNumber: 1,
        title: 'Time Travel – History of C (Updated)',
        passingPercent: 75,
        xpPerStage: 120,
        published: true,
        forceUnlocked: true,
      },
    });
    assert.equal(cfgRes.status, 200);

    const settingsRes = await apiCall(handler, '/api/admin/learning-settings', {
      method: 'PUT',
      cookie: adminCookie,
      body: { sequentialLockEnabled: false },
    });
    assert.equal(settingsRes.status, 200);

    const analyticsRes = await apiCall(handler, '/api/admin/unit1-analytics', {
      method: 'GET',
      cookie: adminCookie,
    });
    assert.equal(analyticsRes.status, 200);
    const studentRow = analyticsRes.data.students.find((s) => s.id === createdStudentId);
    assert.ok(studentRow);
    assert.equal(studentRow.totalXp, 3450);
    assert.equal(studentRow.unit1CompletedStages, 30);
    assert.ok(analyticsRes.data.recentQuizzes.length >= 1);
  });

  it('creates timed Google-Form tests, enforces live schedule window & division, grades answers, and shows score', async () => {
    const now = Date.now();
    // 1. Live test matching student's Div B
    const liveTestRes = await apiCall(handler, '/api/admin/tests', {
      method: 'POST',
      cookie: adminCookie,
      body: {
        title: 'Unit 1 Live Form Test',
        description: 'Timed assessment for Div B',
        targetDivision: 'Div B',
        startsAt: new Date(now - 60_000).toISOString(),
        endsAt: new Date(now + 15 * 60_000).toISOString(),
        durationMinutes: 15,
        isActive: true,
        questions: [
          {
            id: 'q1',
            question: 'Who developed the C programming language?',
            options: ['Dennis Ritchie', 'James Gosling', 'Guido van Rossum', 'Bjarne Stroustrup'],
            correctIndex: 0,
            marks: 2,
            explanation: 'Dennis Ritchie created C at Bell Labs.',
          },
          {
            id: 'q2',
            question: 'Which symbol denotes Decision in a flowchart?',
            options: ['Oval', 'Rectangle', 'Diamond', 'Circle'],
            correctIndex: 2,
            marks: 3,
            explanation: 'Diamonds represent decision branching.',
          },
        ],
      },
    });
    assert.equal(liveTestRes.status, 201);
    const liveTestId = liveTestRes.data.test.id;

    // 2. Expired test -> must NOT show in live tests for students
    const expiredTestRes = await apiCall(handler, '/api/admin/tests', {
      method: 'POST',
      cookie: adminCookie,
      body: {
        title: 'Expired Form Test',
        targetDivision: 'all',
        startsAt: new Date(now - 30 * 60_000).toISOString(),
        endsAt: new Date(now - 5 * 60_000).toISOString(),
        durationMinutes: 10,
        isActive: true,
        questions: [
          { id: 'eq1', question: 'Test?', options: ['Yes', 'No'], correctIndex: 0, marks: 1 },
        ],
      },
    });
    assert.equal(expiredTestRes.status, 201);

    // 3. Student fetches live tests -> sees ONLY liveTestId, without pre-submission answer key
    const stuLiveRes = await apiCall(handler, '/api/student/tests/live', {
      method: 'GET',
      cookie: studentCookie,
    });
    assert.equal(stuLiveRes.status, 200);
    assert.equal(stuLiveRes.data.liveTests.length, 1);
    assert.equal(stuLiveRes.data.liveTests[0].id, liveTestId);
    assert.equal(stuLiveRes.data.liveTests[0].questions[0].correctIndex, undefined);

    // 4. Student submits 1 correct (q2 -> 3 marks) and 1 wrong (q1 -> 0 marks)
    const submitRes = await apiCall(handler, `/api/student/tests/${liveTestId}/submit`, {
      method: 'POST',
      cookie: studentCookie,
      body: {
        answers: { q1: 1, q2: 2 },
        timeTakenSeconds: 45,
      },
    });
    assert.equal(submitRes.status, 200);
    assert.equal(submitRes.data.submission.score, 3);
    assert.equal(submitRes.data.submission.maxScore, 5);
    assert.equal(submitRes.data.submission.correctCount, 1);
    assert.equal(submitRes.data.submission.percentage, 60);
    assert.equal(submitRes.data.submission.breakdown[0].correctIndex, 0);

    // 5. Admin views student submissions & score
    const adminSubsRes = await apiCall(handler, `/api/admin/tests/${liveTestId}/submissions`, {
      method: 'GET',
      cookie: adminCookie,
    });
    assert.equal(adminSubsRes.status, 200);
    assert.equal(adminSubsRes.data.submissions.length, 1);
    assert.equal(adminSubsRes.data.submissions[0].score, 3);
    assert.equal(adminSubsRes.data.submissions[0].division, 'Div B');
  });

  it('records quiz completion time and keeps completed stage boss marks permanent on retry', async () => {
    const quizRes = await apiCall(handler, '/api/student/quiz-attempt', {
      method: 'POST',
      cookie: studentCookie,
      body: {
        quizId: 'c-unit-1-quiz',
        unitId: 'c-unit-1',
        courseId: 'c',
        score: 8,
        totalQuestions: 10,
        passed: true,
        timeTakenSeconds: 74,
      },
    });
    assert.equal(quizRes.status, 201);

    const progRes = await apiCall(handler, '/api/student/progress', {
      method: 'GET',
      cookie: studentCookie,
    });
    assert.equal(progRes.status, 200);
    const savedQuiz = progRes.data.quizAttempts.find((q) => q.quizId === 'c-unit-1-quiz');
    assert.ok(savedQuiz);
    assert.equal(savedQuiz.timeTakenSeconds, 74);

    // Retry boss on already-COMPLETED stage c-u1-t1-s1 with different score -> score stays permanent
    const beforeState = await apiCall(handler, '/api/student/gamified-state?courseId=c', {
      method: 'GET',
      cookie: studentCookie,
    });
    const beforeStage = beforeState.data.stageProgress.find((s) => s.stageId === 'c-u1-t1-s1');
    assert.ok(beforeStage);
    assert.equal(beforeStage.status, 'COMPLETED');

    const retryBoss = await apiCall(handler, '/api/student/stage-activity', {
      method: 'POST',
      cookie: studentCookie,
      body: {
        courseId: 'c',
        unitId: 'c-unit-1',
        topicId: 'c-u1-t1',
        stageId: 'c-u1-t1-s1',
        activityKey: 'boss',
        passed: true,
        score: 99,
        maxScore: 99,
      },
    });
    assert.equal(retryBoss.status, 200);
    assert.equal(retryBoss.data.awardedXp, 0);
    assert.equal(retryBoss.data.alreadyClaimed, true);
    assert.equal(retryBoss.data.stageProgress.bossScore, beforeStage.bossScore);
    assert.equal(retryBoss.data.stageProgress.bossMaxScore, beforeStage.bossMaxScore);
    assert.equal(retryBoss.data.stageProgress.attemptsCount, beforeStage.attemptsCount);

    // Admin inspects full student unit-by-unit progress, quizzes, and timed tests
    const fullProgRes = await apiCall(handler, '/api/admin/students-progress', {
      method: 'GET',
      cookie: adminCookie,
    });
    assert.equal(fullProgRes.status, 200);
    const targetStu = fullProgRes.data.students.find((s) => s.id === createdStudentId);
    assert.ok(targetStu);
    assert.equal(targetStu.totalXp, 3450);
    const u1Summary = targetStu.unitStageSummaries.find((u) => u.unitId === 'c-unit-1');
    assert.ok(u1Summary);
    assert.equal(u1Summary.completedStages, 30);
    assert.ok(targetStu.quizAttempts.some((q) => q.quizId === 'c-unit-1-quiz' && q.timeTakenSeconds === 74));
    assert.ok(targetStu.testSubmissions.some((t) => t.score === 3 && t.maxScore === 5));
  });
});
