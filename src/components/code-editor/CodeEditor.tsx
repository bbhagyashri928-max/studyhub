import React, { useState, useEffect, useRef } from 'react';
import { Play, Copy, Check, Terminal, RotateCcw, AlertCircle, Clock, CheckCircle2, Sparkles, ShieldAlert } from 'lucide-react';
import { compilerService } from '@/services/compiler';
import { ExecutionResult, CourseId } from '@/types';

interface CodeEditorProps {
  initialCode: string;
  language: CourseId;
  title?: string;
  defaultStdin?: string;
  readOnly?: boolean;
  disablePaste?: boolean;
  allowCopy?: boolean;
  onCodeChange?: (code: string) => void;
  onExecutionResult?: (result: ExecutionResult, code: string) => void;
}

interface QuickSnippet {
  label: string;
  insert: string;
  cursorOffset?: number;
}

const C_SNIPPETS: QuickSnippet[] = [
  { label: 'printf', insert: 'printf("");', cursorOffset: -3 },
  { label: 'scanf', insert: 'scanf("%d", &);', cursorOffset: -2 },
  { label: '#include', insert: '#include <stdio.h>\n' },
  { label: 'if ()', insert: 'if () {\n    \n}', cursorOffset: -9 },
  { label: 'for ()', insert: 'for (int i = 0; i < n; i++) {\n    \n}', cursorOffset: -2 },
  { label: '{ }', insert: '{\n    \n}', cursorOffset: -2 },
  { label: ';', insert: ';' },
  { label: '\\n', insert: '\\n' },
  { label: '%d', insert: '%d' },
];

const CPP_SNIPPETS: QuickSnippet[] = [
  { label: 'cout <<', insert: 'std::cout << "" << std::endl;', cursorOffset: -16 },
  { label: 'cin >>', insert: 'std::cin >> ;', cursorOffset: -1 },
  { label: 'endl', insert: ' << std::endl;' },
  { label: '#include', insert: '#include <iostream>\n' },
  { label: 'if ()', insert: 'if () {\n    \n}', cursorOffset: -9 },
  { label: 'for ()', insert: 'for (int i = 0; i < n; i++) {\n    \n}', cursorOffset: -2 },
  { label: '{ }', insert: '{\n    \n}', cursorOffset: -2 },
  { label: ';', insert: ';' },
  { label: '<<', insert: ' << ' },
];

export const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode,
  language,
  title = 'Interactive Code Sandbox',
  defaultStdin = '',
  readOnly = false,
  disablePaste = false,
  allowCopy = true,
  onCodeChange,
  onExecutionResult,
}) => {
  const [code, setCode] = useState(initialCode);
  const [stdin, setStdin] = useState(defaultStdin);
  const [showStdin, setShowStdin] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [pasteBlockedNotice, setPasteBlockedNotice] = useState(false);
  const [fontSize, setFontSize] = useState<number>(13);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const pasteTimerRef = useRef<number | null>(null);

  const triggerPasteNotice = () => {
    setPasteBlockedNotice(true);
    if (pasteTimerRef.current) {
      window.clearTimeout(pasteTimerRef.current);
    }
    pasteTimerRef.current = window.setTimeout(() => {
      setPasteBlockedNotice(false);
    }, 3200);
  };

  useEffect(() => {
    setCode(initialCode);
    setExecutionResult(null);
  }, [initialCode]);

  useEffect(() => {
    setStdin(defaultStdin);
  }, [defaultStdin]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode(initialCode);
    setExecutionResult(null);
    onCodeChange?.(initialCode);
  };

  const handleRun = async () => {
    setIsRunning(true);
    try {
      const result = await compilerService.executeCode({
        code,
        language,
        stdin,
      });
      setExecutionResult(result);
      onExecutionResult?.(result, code);
    } catch (err: unknown) {
      const errRes: ExecutionResult = {
        stdout: '',
        stderr: err instanceof Error ? err.message : 'Execution error occurred',
        exitCode: 1,
      };
      setExecutionResult(errRes);
      onExecutionResult?.(errRes, code);
    } finally {
      setIsRunning(false);
    }
  };

  const updateCodeAndNotify = (nextCode: string, nextCursorPos?: number) => {
    setCode(nextCode);
    onCodeChange?.(nextCode);
    if (nextCursorPos !== undefined) {
      requestAnimationFrame(() => {
        const el = textareaRef.current;
        if (!el) return;
        el.focus();
        el.setSelectionRange(nextCursorPos, nextCursorPos);
      });
    }
  };

  const handleInsertSnippet = (snippet: QuickSnippet) => {
    if (readOnly) return;
    const el = textareaRef.current;
    const start = el ? el.selectionStart : code.length;
    const end = el ? el.selectionEnd : code.length;
    const updated = code.slice(0, start) + snippet.insert + code.slice(end);
    const cursorPos = start + snippet.insert.length + (snippet.cursorOffset || 0);
    updateCodeAndNotify(updated, cursorPos);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!isRunning) void handleRun();
      return;
    }

    if (
      disablePaste &&
      (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') ||
        (e.shiftKey && e.key === 'Insert'))
    ) {
      e.preventDefault();
      triggerPasteNotice();
      return;
    }

    if (readOnly) return;
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if (e.key === 'Tab') {
      e.preventDefault();
      const updated = code.slice(0, start) + '    ' + code.slice(end);
      updateCodeAndNotify(updated, start + 4);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const lineStart = code.lastIndexOf('\n', start - 1) + 1;
      const currentLine = code.slice(lineStart, start);
      const baseIndentMatch = currentLine.match(/^\s*/);
      const baseIndent = baseIndentMatch ? baseIndentMatch[0] : '';
      const extraIndent = currentLine.trimEnd().endsWith('{') ? '    ' : '';
      const insertion = '\n' + baseIndent + extraIndent;
      const updated = code.slice(0, start) + insertion + code.slice(end);
      updateCodeAndNotify(updated, start + insertion.length);
    }
  };

  const lineNumbers = code.split('\n');
  const snippets = language === 'cpp' ? CPP_SNIPPETS : C_SNIPPETS;

  return (
    <div className="rounded-xl overflow-hidden border border-navy-200 dark:border-navy-700 bg-navy-950 shadow-soft text-slate-100 font-mono text-sm">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 bg-navy-900 border-b border-navy-800">
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden sm:flex space-x-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="font-semibold text-[11px] tracking-wider text-teal-400 uppercase flex-shrink-0">
            {language === 'c' ? 'C' : language === 'cpp' ? 'C++' : 'C/C++'}
          </span>
          <span className="text-slate-500 text-xs hidden sm:inline">|</span>
          <span className="text-xs text-slate-300 font-sans truncate max-w-[160px] sm:max-w-xs">{title}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="hidden sm:flex items-center rounded bg-navy-800 border border-navy-700 overflow-hidden">
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(11, s - 1))}
              className="px-2 py-1 text-[11px] text-slate-300 hover:bg-navy-700"
              title="Decrease editor font size"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(18, s + 1))}
              className="px-2 py-1 text-[11px] text-slate-300 hover:bg-navy-700 border-l border-navy-700"
              title="Increase editor font size"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowStdin(!showStdin)}
            className={`px-2 py-1 text-[11px] rounded transition-colors ${
              showStdin ? 'bg-navy-700 text-teal-300' : 'text-slate-400 hover:text-white hover:bg-navy-800'
            }`}
            title="Toggle Custom Input (stdin)"
          >
            Input {showStdin && '✓'}
          </button>

          {allowCopy && (
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 px-2 py-1 text-[11px] rounded bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 transition-colors"
              title="Copy source code to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          )}

          {!readOnly && (
            <button
              type="button"
              onClick={handleReset}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-navy-800 rounded transition-colors"
              title="Reset code to initial"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            title="Run Code (Ctrl + Enter)"
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-teal-500 hover:bg-teal-400 active:scale-95 text-navy-950 font-extrabold text-xs transition-all shadow-sm disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isRunning ? 'animate-pulse' : ''}`} />
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button>
        </div>
      </div>

      {/* Quick Insert Helper Bar for Beginner & Mobile Speed */}
      {!readOnly && (
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0c1a30] border-b border-navy-800 overflow-x-auto">
          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 flex-shrink-0 mr-1">
            <Sparkles className="w-3 h-3 text-teal-400" />
            Quick Insert:
          </span>
          {snippets.map((sn) => (
            <button
              key={sn.label}
              type="button"
              onClick={() => handleInsertSnippet(sn)}
              className="px-2 py-0.5 rounded bg-navy-800 hover:bg-teal-500/20 border border-navy-700 hover:border-teal-400/50 text-[11px] font-mono text-teal-300 whitespace-nowrap transition-colors"
            >
              {sn.label}
            </button>
          ))}
        </div>
      )}

      {/* Paste Blocked Anti-Copy Warning */}
      {pasteBlockedNotice && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-950/70 border-b border-amber-700/60 text-amber-200 text-[11px] font-sans font-semibold">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span>External paste is disabled in Practical Lab — type your code directly using the keyboard or Quick Insert buttons.</span>
        </div>
      )}

      {/* Code Input Area with Line Number Gutter */}
      <div className="relative flex min-h-[260px] max-h-[460px] bg-navy-950 text-slate-100">
        <div
          ref={gutterRef}
          aria-hidden="true"
          style={{ fontSize: `${fontSize}px` }}
          className="select-none py-3.5 px-2.5 text-right font-mono leading-relaxed text-slate-500 bg-[#091221] border-r border-navy-800/90 overflow-hidden min-w-[2.5rem]"
        >
          {lineNumbers.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          value={code}
          onChange={e => updateCodeAndNotify(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={e => {
            if (disablePaste) {
              e.preventDefault();
              triggerPasteNotice();
            }
          }}
          onDrop={e => {
            if (disablePaste) {
              e.preventDefault();
              triggerPasteNotice();
            }
          }}
          onScroll={e => {
            if (gutterRef.current) {
              gutterRef.current.scrollTop = e.currentTarget.scrollTop;
            }
          }}
          readOnly={readOnly}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          style={{ fontSize: `${fontSize}px` }}
          className="w-full py-3.5 px-3 font-mono leading-relaxed bg-transparent resize-y outline-none focus:ring-0 border-none text-slate-200 selection:bg-teal-700 selection:text-white overflow-auto"
          rows={Math.max(10, lineNumbers.length)}
        />
      </div>

      {/* Optional stdin area */}
      {showStdin && (
        <div className="border-t border-navy-800 bg-navy-900/90 p-3">
          <label className="block text-xs font-sans text-slate-400 mb-1 font-medium">
            Program Standard Input (stdin):
          </label>
          <input
            type="text"
            value={stdin}
            onChange={e => setStdin(e.target.value)}
            placeholder="e.g. 25 17 or input arguments"
            className="w-full px-3 py-1.5 text-xs bg-navy-950 border border-navy-700 rounded text-slate-200 outline-none focus:border-teal-400"
          />
        </div>
      )}

      {/* Console Output Terminal */}
      {executionResult && (
        <div className="border-t border-navy-800 bg-[#0c1522] p-4 text-xs">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-navy-800 text-slate-400 font-sans">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-teal-400" />
              <span className="font-semibold text-slate-200">Terminal Output</span>
              {executionResult.exitCode === 0 ? (
                <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Exited with code 0
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[11px] text-rose-400 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" /> Exited with error ({executionResult.exitCode})
                </span>
              )}
            </div>

            {executionResult.executionTimeMs !== undefined && (
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <Clock className="w-3 h-3 text-slate-500" />
                {executionResult.executionTimeMs} ms
              </span>
            )}
          </div>

          {executionResult.stdout && (
            <pre className="text-emerald-300 font-mono text-xs whitespace-pre-wrap leading-relaxed">
              {executionResult.stdout}
            </pre>
          )}

          {executionResult.stderr && (
            <pre className="text-rose-400 font-mono text-xs whitespace-pre-wrap leading-relaxed mt-2 p-2 bg-rose-950/30 rounded border border-rose-900/50">
              {executionResult.stderr}
            </pre>
          )}
        </div>
      )}
    </div>
  );
};
