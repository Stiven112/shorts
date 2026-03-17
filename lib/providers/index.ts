import { CaseStatusProvider } from '@/lib/types/provider';
import { MockCaseStatusProvider } from './mock-provider';
import { UscisCaseStatusProvider } from './uscis-provider';

export function getCaseStatusProvider(): CaseStatusProvider {
  const provider = process.env.CASE_STATUS_PROVIDER ?? 'mock';
  return provider === 'uscis' ? new UscisCaseStatusProvider() : new MockCaseStatusProvider();
}
