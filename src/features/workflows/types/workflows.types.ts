import { WORKFLOW_OWNERSHIP_FILTERS, WORKFLOW_PERMISSIONS } from '../constants/workflows.constants';

export type WorkflowRole = 'OWNER' | 'EDITOR' | 'VIEWER';

export type WorkflowPermission = (typeof WORKFLOW_PERMISSIONS)[keyof typeof WORKFLOW_PERMISSIONS];

export type WorkflowOwnershipFilter = keyof typeof WORKFLOW_OWNERSHIP_FILTERS;

export interface WorkflowPerson {
  id: string;
  name: string;
}

// `role` is the caller's, for display only; access decisions read `permissions` on the detail.
export interface WorkflowSummary {
  id: string;
  name: string;
  description: string | null;
  latestVersion: number;
  activeVersionId: string | null;
  createdAt: string;
  updatedAt: string;
  role: WorkflowRole;
  owner: WorkflowPerson;
}

export interface CreateWorkflowInput {
  name: string;
  description?: string;
}
