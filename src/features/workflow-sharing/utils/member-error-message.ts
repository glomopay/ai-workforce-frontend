import { WorkflowMemberError } from '../errors/workflow-member.error';
import { WorkflowMemberErrorCode } from '../types/workflow-sharing.types';

import { ValidationError } from '@/features/workflows/public';

const MEMBER_ERROR_MESSAGES: Record<WorkflowMemberErrorCode, string> = {
  WORKFLOW_MEMBER_USER_NOT_FOUND: 'No one with that email has signed in yet. They need to sign in once before you can add them.',
  WORKFLOW_MEMBER_ALREADY_EXISTS: 'They already have access. Their row is highlighted below.',
  WORKFLOW_MEMBER_IS_OWNER: 'They own this workflow now, so their access can’t change. The list is up to date.',
  WORKFLOW_MEMBER_NOT_FOUND: 'They no longer have access. The list is up to date.',
  WORKFLOW_PERMISSION_DENIED: 'Your access changed, so you can no longer manage members. The list is up to date.',
};

// Only the errors the member hooks keep out of the error boundary reach here.
export const memberErrorMessage = (error: Error): string => {
  if (error instanceof ValidationError) return 'Enter a full email address.';
  if (error instanceof WorkflowMemberError) return MEMBER_ERROR_MESSAGES[error.code];
  throw error;
};
