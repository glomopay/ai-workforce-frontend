import { Workflow, WorkflowResponse } from '../types/workflow-editor.types';

// What a membership change can move: who may do what, who owns it, and whether (and as whom) it runs.
export const pickAccess = ({ role, permissions, owner, activatedBy, activeVersionId }: WorkflowResponse) => ({
  role,
  permissions,
  owner,
  activatedBy,
  activeVersionId,
});

// Mutations don't return `credentials`, so the loaded list stays until the next GET.
export const keepCredentials = (response: WorkflowResponse) => (workflow: Workflow | undefined) =>
  workflow && { ...response, credentials: workflow.credentials };
