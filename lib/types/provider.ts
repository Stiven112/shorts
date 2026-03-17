export type NormalizedCaseStatus = {
  receiptNumber: string;
  formType: string;
  submittedDate: Date | null;
  modifiedDate: Date | null;
  currentStatusTextEn: string;
  currentStatusDescriptionEn: string;
  currentStatusTextEs: string;
  currentStatusDescriptionEs: string;
  rawPayload: Record<string, unknown>;
};

export interface CaseStatusProvider {
  getCaseStatus(receiptNumber: string): Promise<NormalizedCaseStatus>;
}
