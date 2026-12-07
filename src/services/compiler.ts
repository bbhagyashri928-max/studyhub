import { ExecutionResult, CourseId } from '@/types';

export interface RunCodeOptions {
  code: string;
  language: CourseId;
  stdin?: string;
}

export const compilerService = {
  executeCode: async ({ code, language, stdin = '' }: RunCodeOptions): Promise<ExecutionResult> => {
    const startTime = performance.now();
    const isCpp = language === 'cpp' || code.includes('<iostream>') || code.includes('class ') || code.includes('std::');
    // Judge0 CE language IDs: 54 = C++ (GCC 9.2.0), 50 = C (GCC 9.2.0)
    const languageId = isCpp ? 54 : 50;

    // 1. Attempt genuine sandboxed compilation & execution via Judge0 CE public API
    try {
      const response = await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          source_code: code,
          language_id: languageId,
          stdin: stdin,
          cpu_time_limit: 5,
          memory_limit: 128000,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const duration = Math.round(performance.now() - startTime);

        // Check for compilation errors
        if (data.compile_output) {
          return {
            stdout: '',
            stderr: `[Compilation Error]\n${data.compile_output.trim()}`,
            executionTimeMs: duration,
            exitCode: data.status?.id === 6 ? 1 : (data.exit_code ?? 1),
          };
        }

        // Check for runtime errors or signals (e.g. SIGFPE division by zero)
        if (data.status && data.status.id !== 3) {
          const errMsg = data.stderr?.trim() || data.message?.trim() || data.status.description || 'Execution failed';
          return {
            stdout: data.stdout || '',
            stderr: `[${data.status.description || 'Runtime Error'}]\n${errMsg}`,
            executionTimeMs: duration,
            exitCode: data.exit_code ?? 1,
          };
        }

        // Successful execution (Status 3 = Accepted)
        return {
          stdout: data.stdout || (data.stderr ? '' : 'Program finished with no output.'),
          stderr: data.stderr?.trim() || undefined,
          executionTimeMs: duration,
          exitCode: data.exit_code ?? 0,
        };
      }
    } catch {
      // Fallback if client is offline or network blocks external calls
    }

    // 2. Never pretend compilation succeeded if the real GCC compiler could not execute
    const duration = Math.round(performance.now() - startTime);
    return {
      stdout: '',
      stderr:
        '[Compiler Unavailable] Could not reach the live GCC compiler service (Judge0 CE). Check your internet connection and retry — CodeViva never fakes compilation output.',
      executionTimeMs: duration,
      exitCode: 1,
    };
  },
};
