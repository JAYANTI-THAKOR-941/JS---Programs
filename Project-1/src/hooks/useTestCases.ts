import { useState, useCallback } from 'react';

// ──────────────────────────────────────────────────────────
// Hook: useTestCases — manages test case status
// ──────────────────────────────────────────────────────────
import { testCases as initialTestCases, TestCase } from '../data/networkData';

export function useTestCases() {
  const [cases, setCases] = useState<TestCase[]>(initialTestCases);

  const updateStatus = useCallback((id: string, status: TestCase['status'], actual?: string) => {
    setCases(prev =>
      prev.map(tc =>
        tc.id === id ? { ...tc, status, actual: actual ?? tc.actual } : tc
      )
    );
  }, []);

  const stats = {
    total: cases.length,
    pass: cases.filter(c => c.status === 'pass').length,
    fail: cases.filter(c => c.status === 'fail').length,
    notTested: cases.filter(c => c.status === 'not-tested').length,
  };

  return { cases, updateStatus, stats };
}
