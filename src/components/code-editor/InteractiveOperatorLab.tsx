import React, { useState } from 'react';
import { 
  Play, Copy, Check, Terminal, RotateCcw, AlertCircle, Clock, 
  CheckCircle2, Lightbulb, FileCode, CheckSquare, Sparkles, X, ChevronRight, HelpCircle
} from 'lucide-react';
import { compilerService } from '@/services/compiler';
import { ExecutionResult, CourseId } from '@/types';
import confetti from 'canvas-confetti';

interface TestCase {
  id: number;
  label: string;
  stdin: string;
  expectedKeywords: string[];
}

interface InteractiveOperatorLabProps {
  initialCode?: string;
  defaultStdin?: string;
  title?: string;
  lessonExplanation?: string;
  instructions?: string[];
  exampleInput?: string;
  expectedOutput?: string;
  hints?: string[];
  testCases?: TestCase[];
  onPassedTests?: (xp: number) => void;
}

const DEFAULT_STARTER_CODE = `#include <iostream>
using namespace std;

int main() {
    int a, b;

    cout << "Enter first number: ";
    cin >> a;

    cout << "Enter second number: ";
    cin >> b;

    cout << "\\nAddition: " << a + b;
    cout << "\\nSubtraction: " << a - b;
    cout << "\\nMultiplication: " << a * b;

    if (b != 0) {
        cout << "\\nDivision: " << a / b;
        cout << "\\nModulus: " << a % b;
    } else {
        cout << "\\nDivision and modulus are not possible with zero.";
    }

    return 0;
}`;

const DEFAULT_TEST_CASES: TestCase[] = [
  {
    id: 1,
    label: 'Standard Operands (10, 3)',
    stdin: '10\n3\n',
    expectedKeywords: ['Addition: 13', 'Subtraction: 7', 'Multiplication: 30', 'Division: 3', 'Modulus: 1']
  },
  {
    id: 2,
    label: 'Exact Multiples (28, 7)',
    stdin: '28\n7\n',
    expectedKeywords: ['Addition: 35', 'Subtraction: 21', 'Multiplication: 196', 'Division: 4', 'Modulus: 0']
  },
  {
    id: 3,
    label: 'Division by Zero Guard (15, 0)',
    stdin: '15\n0\n',
    expectedKeywords: ['Addition: 15', 'Subtraction: 15', 'Multiplication: 0', 'not possible with zero']
  }
];

export const InteractiveOperatorLab: React.FC<InteractiveOperatorLabProps> = ({
  initialCode = DEFAULT_STARTER_CODE,
  defaultStdin = '10\n3',
  title = 'Basic Arithmetic Calculator — C++ Lab',
  lessonExplanation = 'In C++, arithmetic operators compute fundamental mathematics. Notice that integer division (a / b) automatically discards the fractional part (truncation towards zero), and modulus (a % b) returns the exact integer remainder.',
  instructions = [
    'Inspect the editable starter code implementing all 5 arithmetic operators.',
    'Click "Run Code" with input 10 and 3 to observe addition, subtraction, multiplication, integer division, and modulus.',
    'Test with custom numbers by modifying standard input (stdin) or modifying the code.',
    'Run the automated test suite to verify your implementation!'
  ],
  exampleInput = '10\n3',
  expectedOutput = `Addition: 13
Subtraction: 7
Multiplication: 30
Division: 3
Modulus: 1`,
  hints = [
    'Integer division (10 / 3) equals 3, NOT 3.333! The fractional part is completely truncated.',
    'Modulus (10 % 3) equals 1, because 10 = (3 * 3) + 1.',
    'Always guard division and modulus with (b != 0) to avoid fatal division-by-zero crashes!'
  ],
  testCases = DEFAULT_TEST_CASES,
  onPassedTests
}) => {
  const [code, setCode] = useState(initialCode);
  const [stdin, setStdin] = useState(defaultStdin);
  const [showStdin, setShowStdin] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [testResults, setTestResults] = useState<{ id: number; passed: boolean; details?: string }[] | null>(null);
  const [activeTab, setActiveTab] = useState<'terminal' | 'tests'>('terminal');

  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(12, lineCount) }, (_, i) => i + 1);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode(initialCode);
    setStdin(defaultStdin);
    setExecutionResult(null);
    setTestResults(null);
  };

  const handleClearOutput = () => {
    setExecutionResult(null);
  };

  const handleRun = async () => {
    setIsRunning(true);
    setActiveTab('terminal');
    try {
      const result = await compilerService.executeCode({
        code,
        language: 'cpp',
        stdin,
      });
      setExecutionResult(result);
    } catch (err: unknown) {
      setExecutionResult({
        stdout: '',
        stderr: err instanceof Error ? err.message : 'Execution error occurred',
        exitCode: 1,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleRunTests = async () => {
    setIsRunningTests(true);
    setActiveTab('tests');
    const results: { id: number; passed: boolean; details?: string }[] = [];

    for (const tc of testCases) {
      try {
        const res = await compilerService.executeCode({
          code,
          language: 'cpp',
          stdin: tc.stdin,
        });

        const output = (res.stdout || '') + (res.stderr || '');
        const allKeywordsPresent = tc.expectedKeywords.every(kw => 
          output.toLowerCase().includes(kw.toLowerCase())
        );

        results.push({
          id: tc.id,
          passed: res.exitCode === 0 && allKeywordsPresent,
          details: res.exitCode !== 0 ? 'Exited with runtime error' : undefined
        });
      } catch {
        results.push({ id: tc.id, passed: false, details: 'Execution failed' });
      }
    }

    setTestResults(results);
    setIsRunningTests(false);

    const allPassed = results.every(r => r.passed);
    if (allPassed) {
      if (onPassedTests) onPassedTests(75);
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col text-slate-100 font-sans">
      {/* Top Banner Header */}
      <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400">
            <FileCode className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
              {title}
              <span className="text-[10px] px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-mono font-bold">
                C++20 GCC 9.2.0
              </span>
            </h3>
            <span className="text-[11px] text-slate-400">Genuine Judge0 CE Sandboxed Execution Engine</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowStdin(!showStdin)}
            className={`px-3 py-1.5 text-xs rounded-xl font-medium transition-all ${
              showStdin ? 'bg-slate-800 text-teal-300 border border-teal-500/30' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            stdin {showStdin ? '✓' : ''}
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
            title="Copy source code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
            title="Reset code"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleRunTests}
            disabled={isRunningTests || isRunning}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 font-bold text-xs transition-all disabled:opacity-50"
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isRunningTests ? 'Evaluating...' : 'Run Tests'}</span>
          </button>

          <button
            onClick={handleRun}
            disabled={isRunning || isRunningTests}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 active:scale-95 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-teal-500/20 disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isRunning ? 'animate-pulse' : ''}`} />
            <span>{isRunning ? 'Compiling...' : 'Run Code'}</span>
          </button>
        </div>
      </div>

      {/* Split Body Layout (Desktop: 2 Columns, Mobile: Stacked) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        {/* Left Section: Instructions, Explanation, Expected Output, Hints */}
        <div className="lg:col-span-5 p-4 sm:p-5 bg-slate-950/70 border-b lg:border-b-0 lg:border-r border-slate-800 space-y-4 overflow-y-auto max-h-[600px] text-xs">
          {/* Lesson Explanation */}
          <div className="space-y-1.5">
            <span className="font-mono text-teal-400 font-bold uppercase tracking-wider text-[11px] block">
              1. Lesson Explanation
            </span>
            <p className="text-slate-300 leading-relaxed">
              {lessonExplanation}
            </p>
          </div>

          {/* Coding Instructions */}
          <div className="space-y-2 pt-1 border-t border-slate-850">
            <span className="font-mono text-cyan-400 font-bold uppercase tracking-wider text-[11px] block">
              2. Coding Instructions
            </span>
            <ul className="space-y-1.5 text-slate-300">
              {instructions.map((inst, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span>{inst}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Example Input & Expected Output Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-850">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 font-mono">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Example Input (stdin)</span>
              <pre className="text-slate-200 text-xs whitespace-pre-wrap">{exampleInput}</pre>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 font-mono">
              <span className="text-[10px] text-teal-400 uppercase font-bold block">Expected Output</span>
              <pre className="text-emerald-300 text-xs whitespace-pre-wrap">{expectedOutput}</pre>
            </div>
          </div>

          {/* Hints Section */}
          <div className="space-y-2 pt-1 border-t border-slate-850">
            <span className="font-mono text-amber-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              Pro Tips & Edge Cases
            </span>
            <div className="space-y-1.5">
              {hints.map((hint, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px] leading-relaxed">
                  {hint}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section: C++ Editor + stdin + Terminal / Test Results */}
        <div className="lg:col-span-7 flex flex-col bg-slate-950 font-mono">
          {/* Monaco-Style Dark C++ Editor with Line Numbers */}
          <div className="flex-1 relative flex min-h-[300px] max-h-[460px] overflow-auto bg-[#0a0f18] text-slate-100 border-b border-slate-800">
            {/* Gutter / Line Numbers */}
            <div className="select-none py-4 px-3 text-right bg-[#070b12] text-slate-600 text-xs border-r border-slate-800/80 w-12 flex-shrink-0">
              {lineNumbers.map(n => (
                <div key={n} className="leading-6">{n}</div>
              ))}
            </div>

            {/* Code Input Area */}
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 p-4 font-mono text-xs sm:text-sm leading-6 bg-transparent resize-none outline-none border-none text-slate-200 selection:bg-teal-700/60 selection:text-white"
            />
          </div>

          {/* stdin Input Area */}
          {showStdin && (
            <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center gap-3">
              <span className="text-[11px] text-slate-400 font-mono flex-shrink-0">
                stdin (inputs for cin &gt;&gt;):
              </span>
              <input
                type="text"
                value={stdin}
                onChange={e => setStdin(e.target.value)}
                placeholder="e.g. 10 3"
                className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 font-mono text-xs text-slate-200 focus:outline-none focus:border-teal-400"
              />
            </div>
          )}

          {/* Terminal / Test Case Results Tab Switcher */}
          <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('terminal')}
                className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'terminal' ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Console Output</span>
              </button>

              <button
                onClick={() => setActiveTab('tests')}
                className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'tests' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-400 hover:text-white'
                }`}
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>Test Suite {testResults && `(${testResults.filter(t => t.passed).length}/${testCases.length})`}</span>
              </button>
            </div>

            {executionResult && activeTab === 'terminal' && (
              <button
                onClick={handleClearOutput}
                className="text-slate-400 hover:text-slate-200 text-[11px]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Output Display Area */}
          <div className="p-4 bg-[#070b12] min-h-[160px] max-h-[260px] overflow-auto text-xs font-mono">
            {activeTab === 'terminal' ? (
              executionResult ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pb-1 border-b border-slate-800">
                    <span className="flex items-center gap-1.5">
                      {executionResult.exitCode === 0 ? (
                        <span className="text-emerald-400 flex items-center gap-1 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Exit Code 0 (Success)
                        </span>
                      ) : (
                        <span className="text-rose-400 flex items-center gap-1 font-bold">
                          <AlertCircle className="w-3.5 h-3.5" /> Exit Code {executionResult.exitCode}
                        </span>
                      )}
                    </span>
                    {executionResult.executionTimeMs !== undefined && (
                      <span className="flex items-center gap-1 text-slate-500">
                        <Clock className="w-3 h-3" /> {executionResult.executionTimeMs} ms
                      </span>
                    )}
                  </div>

                  {executionResult.stdout && (
                    <pre className="text-emerald-300 whitespace-pre-wrap leading-relaxed">
                      {executionResult.stdout}
                    </pre>
                  )}

                  {executionResult.stderr && (
                    <pre className="text-rose-400 whitespace-pre-wrap leading-relaxed p-2.5 rounded-lg bg-rose-950/30 border border-rose-900/50">
                      {executionResult.stderr}
                    </pre>
                  )}
                </div>
              ) : (
                <div className="text-slate-500 text-center py-6">
                  Click <strong className="text-teal-400">"Run Code"</strong> to compile and execute on Judge0 CE C++ server.
                </div>
              )
            ) : (
              /* Test Cases Tab */
              <div className="space-y-2">
                {testCases.map(tc => {
                  const result = testResults?.find(r => r.id === tc.id);

                  return (
                    <div
                      key={tc.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                        result === undefined
                          ? 'bg-slate-900/60 border-slate-800 text-slate-400'
                          : result.passed
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                          : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {result === undefined ? (
                          <div className="w-4 h-4 rounded-full border border-slate-600" />
                        ) : result.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                        )}
                        <div>
                          <span className="font-bold text-xs">{tc.label}</span>
                          <span className="text-[10px] text-slate-400 block font-mono">Input: {tc.stdin.replace(/\n/g, ' ')}</span>
                        </div>
                      </div>

                      <span className="text-[11px] font-mono font-bold">
                        {result === undefined ? 'Pending' : result.passed ? 'PASSED' : 'FAILED'}
                      </span>
                    </div>
                  );
                })}

                {testResults && testResults.every(r => r.passed) && (
                  <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 text-emerald-300 text-center text-xs font-bold mt-2">
                    🎉 All Test Cases Passed Successfully! (+75 XP)
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
