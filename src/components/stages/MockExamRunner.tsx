import React, { useState, useEffect } from 'react';
import { MockExamData, MockExamQuestion } from '@/types';
import { 
  Award, Clock, CheckCircle2, XCircle, AlertTriangle, RotateCcw, 
  HelpCircle, Sparkles, BookOpen, ChevronRight, Sliders, Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MockExamRunnerProps {
  examData: MockExamData;
  onExamCompleted?: (score: number, totalMarks: number) => void;
}

export const MockExamRunner: React.FC<MockExamRunnerProps> = ({ examData, onExamCompleted }) => {
  // Configurable settings
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [duration, setDuration] = useState(examData.durationMinutes);
  const [totalQuestionsLimit, setTotalQuestionsLimit] = useState(examData.questions.length);

  // Exam runtime state
  const [examStarted, setExamStarted] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: string }>({});

  const activeQuestions = examData.questions.slice(0, totalQuestionsLimit);
  const currentQ = activeQuestions[currentQIndex];

  // Timer countdown
  useEffect(() => {
    if (!examStarted || examFinished) return;
    if (timeLeft <= 0) {
      handleFinishExam();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [examStarted, examFinished, timeLeft]);

  const handleStartExam = () => {
    setExamStarted(true);
    setExamFinished(false);
    setTimeLeft(duration * 60);
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setIsConfigOpen(false);
  };

  const handleSelectOption = (qId: string, answer: string) => {
    if (examFinished) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: answer }));
  };

  const handleFinishExam = () => {
    setExamFinished(true);

    // Calculate score
    let score = 0;
    activeQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score += q.marks;
      }
    });

    const maxMarks = activeQuestions.reduce((acc, q) => acc + q.marks, 0);
    if (onExamCompleted) {
      onExamCompleted(score, maxMarks);
    }

    if (score / maxMarks >= 0.7) {
      confetti({ particleCount: 100, spread: 90, origin: { y: 0.6 } });
    }
  };

  // Score summary calculations
  const totalMaxMarks = activeQuestions.reduce((acc, q) => acc + q.marks, 0);
  const totalScore = activeQuestions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctAnswer ? acc + q.marks : acc;
  }, 0);
  const percentage = Math.round((totalScore / totalMaxMarks) * 100);

  // Weak concepts identification
  const categoryPerformance: { [cat: string]: { correct: number; total: number } } = {};
  activeQuestions.forEach(q => {
    if (!categoryPerformance[q.conceptCategory]) {
      categoryPerformance[q.conceptCategory] = { correct: 0, total: 0 };
    }
    categoryPerformance[q.conceptCategory].total += 1;
    if (selectedAnswers[q.id] === q.correctAnswer) {
      categoryPerformance[q.conceptCategory].correct += 1;
    }
  });

  const weakCategories = Object.entries(categoryPerformance)
    .filter(([_, perf]) => perf.correct / perf.total < 0.6)
    .map(([cat]) => cat);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl text-slate-100 font-sans space-y-5">
      {/* Top Exam Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-mono text-teal-400 font-bold uppercase tracking-wider block">
            Stage 6 Capstone Assessment
          </span>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-100 flex items-center gap-2">
            {examData.title}
          </h3>
          <p className="text-xs text-slate-400">
            University examination paper testing theoretical definitions, precedence rules, output predictions, and practical debugging.
          </p>
        </div>

        {/* Exam Controls / Settings */}
        <div className="flex items-center gap-2">
          {!examStarted && (
            <button
              onClick={() => setIsConfigOpen(!isConfigOpen)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Configure Exam</span>
            </button>
          )}

          {examStarted && !examFinished && (
            <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold border ${
              timeLeft < 300 ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 animate-pulse' : 'bg-slate-800 border-slate-700 text-slate-200'
            }`}>
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Time Left: {formatTimer(timeLeft)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Teacher / Student Configuration Panel */}
      {isConfigOpen && !examStarted && (
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
          <div className="font-bold text-slate-200 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-teal-400" />
            <span>Examination Configuration Controls</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 block mb-1">Duration (Minutes):</label>
              <input
                type="number"
                min={5}
                max={90}
                value={duration}
                onChange={e => setDuration(Math.max(5, parseInt(e.target.value) || 5))}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-slate-200 text-xs"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Question Count:</label>
              <select
                value={totalQuestionsLimit}
                onChange={e => setTotalQuestionsLimit(parseInt(e.target.value))}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-slate-200 text-xs"
              >
                <option value={5}>5 Questions (Express Mode)</option>
                <option value={8}>8 Questions (Standard Mode)</option>
                <option value={examData.questions.length}>All {examData.questions.length} Questions (Full University Paper)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Not Started State */}
      {!examStarted && (
        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-800 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-500/20 border border-teal-500/40 text-teal-400 flex items-center justify-center mx-auto">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-100">Ready to take the Mock Examination?</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
              This paper assesses all 6 stages: Arithmetic, Assignment, Increment/Decrement, Pre vs Post, Bug Fixing, and Real-World Systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-300">
            <span className="px-3 py-1 rounded-lg bg-slate-800">Total Questions: {activeQuestions.length}</span>
            <span className="px-3 py-1 rounded-lg bg-slate-800">Total Marks: {totalMaxMarks}</span>
            <span className="px-3 py-1 rounded-lg bg-slate-800">Passing Grade: 70%</span>
            <span className="px-3 py-1 rounded-lg bg-slate-800">Duration: {duration} mins</span>
          </div>

          <button
            onClick={handleStartExam}
            className="px-8 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-teal-500/20"
          >
            Start Mock Examination
          </button>
        </div>
      )}

      {/* Active Exam Question Viewer */}
      {examStarted && !examFinished && currentQ && (
        <div className="space-y-4">
          {/* Question Index Progress Bar */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Question {currentQIndex + 1} of {activeQuestions.length}</span>
            <span className="font-mono text-teal-400 font-bold">[{currentQ.marks} Marks]</span>
          </div>

          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-teal-500 h-full transition-all duration-300"
              style={{ width: `${((currentQIndex + 1) / activeQuestions.length) * 100}%` }}
            />
          </div>

          {/* Question Card */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono border-b border-slate-850 pb-2">
              <span className="px-2 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/30">
                {currentQ.conceptCategory}
              </span>
              <span>Question ID: {currentQ.id}</span>
            </div>

            <h4 className="font-bold text-sm sm:text-base text-slate-100 leading-relaxed">
              {currentQ.question}
            </h4>

            {currentQ.codeSnippet && (
              <pre className="font-mono text-xs text-slate-300 p-3 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto">
                {currentQ.codeSnippet}
              </pre>
            )}

            {/* MCQ Options */}
            {currentQ.options && (
              <div className="space-y-2 pt-2">
                {currentQ.options.map((opt, i) => {
                  const isSelected = selectedAnswers[currentQ.id] === opt;

                  return (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(currentQ.id, opt)}
                      className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-teal-500/20 border-teal-400 text-teal-200 ring-2 ring-teal-500/30'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-[10px] font-mono">
                        {String.fromCharCode(65 + i)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Question Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              disabled={currentQIndex === 0}
              onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs font-semibold transition-all"
            >
              Previous
            </button>

            {currentQIndex < activeQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentQIndex(prev => prev + 1)}
                className="px-6 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
              >
                <span>Next Question</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleFinishExam}
                className="px-6 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20"
              >
                Submit Examination
              </button>
            )}
          </div>
        </div>
      )}

      {/* Exam Finished Results Report */}
      {examFinished && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-800 text-center space-y-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto ${
              percentage >= 70 ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400' : 'bg-amber-500/20 border border-amber-500/40 text-amber-400'
            }`}>
              <Award className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-bold">
                Examination Performance Report
              </span>
              <h3 className="text-2xl font-black text-slate-100 mt-1">
                {totalScore} / {totalMaxMarks} Marks ({percentage}%)
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {percentage >= 70
                  ? 'Outstanding! You have passed the Operator Master Examination with Distinction!'
                  : 'Good attempt. Review your weak concept categories below and retry to attain mastery.'}
              </p>
            </div>

            {/* Weak Concepts Diagnostic */}
            {weakCategories.length > 0 && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-left space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Recommended Revision Topics:</span>
                </div>
                <p className="text-xs text-slate-300">
                  Focus extra study and practice on: <strong className="text-amber-200">{weakCategories.join(', ')}</strong>.
                </p>
              </div>
            )}

            <button
              onClick={handleStartExam}
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Examination</span>
            </button>
          </div>

          {/* Question-by-Question Solution Breakdown */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Detailed Question Explanations & Model Answers</span>
            </h4>

            <div className="space-y-2.5">
              {activeQuestions.map((q, idx) => {
                const userAns = selectedAnswers[q.id];
                const isCorrect = userAns === q.correctAnswer;

                return (
                  <div key={q.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-slate-400">Question {idx + 1} ({q.marks} Marks)</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                      }`}>
                        {isCorrect ? 'CORRECT' : 'INCORRECT'}
                      </span>
                    </div>

                    <p className="font-medium text-slate-200">{q.question}</p>

                    <div className="flex flex-wrap gap-4 text-[11px] pt-1">
                      <span>Your Answer: <strong className={isCorrect ? 'text-emerald-400' : 'text-rose-400'}>{userAns || '(Not Answered)'}</strong></span>
                      <span>Correct Answer: <strong className="text-emerald-400">{q.correctAnswer}</strong></span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-850 text-slate-400 text-[11px]">
                      <strong>Explanation: </strong>{q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
