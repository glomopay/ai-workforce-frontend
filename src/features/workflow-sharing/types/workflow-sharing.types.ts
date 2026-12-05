import { WorkflowPermission, WorkflowPerson, WorkflowRole } from '@/features/workflows/public';

export interface SharingUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

export interface WorkflowMember {
  role: WorkflowRole;
  createdAt: string;
  user: SharingUser;
}

// The owner's role only moves by transfer, so it is never one a member can be given.
export type MemberRole = Exclude<WorkflowRole, 'OWNER'>;

export interface MemberChange {
  workflowDeactivated: boolean;
}

export interface OwnershipTransfer {
  owner: WorkflowMember;
  previousOwner: WorkflowMember;
}

// The slice of the workflow detail the share surface reads.
export interface SharedWorkflow {
  id: string;
  name: string;
  permissions: WorkflowPermission[];
  owner: WorkflowPerson;
  activatedBy: WorkflowPerson | null;
}

export type WorkflowMemberErrorCode =
  | 'WORKFLOW_MEMBER_USER_NOT_FOUND'
  | 'WORKFLOW_MEMBER_ALREADY_EXISTS'
  | 'WORKFLOW_MEMBER_IS_OWNER'
  | 'WORKFLOW_MEMBER_NOT_FOUND'
  | 'WORKFLOW_PERMISSION_DENIED';

export interface SharingErrorResponse {
  statusCode: number;
  message: string;
  errorCode: WorkflowMemberErrorCode | 'WORKFLOW_NOT_FOUND';
}
