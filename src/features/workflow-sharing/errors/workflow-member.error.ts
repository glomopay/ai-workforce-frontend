import { WorkflowMemberErrorCode } from '../types/workflow-sharing.types';

export class WorkflowMemberError extends Error {
  readonly code: WorkflowMemberErrorCode;

  constructor(code: WorkflowMemberErrorCode, message: string) {
    super(message);
    this.name = 'WorkflowMemberError';
    this.code = code;
  }
}
