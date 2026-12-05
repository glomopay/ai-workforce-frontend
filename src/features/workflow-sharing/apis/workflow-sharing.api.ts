import { WORKFLOW_SHARING_ENDPOINTS } from '../constants/workflow-sharing.constants';
import { WorkflowMemberError } from '../errors/workflow-member.error';
import { MemberChange, MemberRole, OwnershipTransfer, SharingErrorResponse, SharingUser, WorkflowMember } from '../types/workflow-sharing.types';

import { ValidationError, WorkflowNotFoundError } from '@/features/workflows/public';

const throwSharingError = async (response: Response, request: string): Promise<never> => {
  if (response.status === 400) throw new ValidationError((await response.json()).errors);
  const body: SharingErrorResponse = await response.json();
  if (body.errorCode === 'WORKFLOW_NOT_FOUND') throw new WorkflowNotFoundError();
  if (body.errorCode) throw new WorkflowMemberError(body.errorCode, body.message);
  throw new Error(`${request} failed with ${response.status}`);
};

const send = async <T>(url: string, method: string, body?: object): Promise<T> => {
  const response = await fetch(url, {
    method,
    credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body && JSON.stringify(body),
  });
  if (!response.ok) await throwSharingError(response, `${method} ${url}`);
  return response.json();
};

// A malformed id fails validation with a 400, which is a missing workflow all the same.
export const fetchMembers = async (workflowId: string): Promise<WorkflowMember[]> => {
  const url = WORKFLOW_SHARING_ENDPOINTS.MEMBERS(workflowId);
  const response = await fetch(url, { credentials: 'include' });
  if (response.status === 400) throw new WorkflowNotFoundError();
  if (!response.ok) await throwSharingError(response, `GET ${url}`);
  return (await response.json()).members;
};

export const addMember = (workflowId: string, email: string, role: MemberRole) =>
  send<WorkflowMember>(WORKFLOW_SHARING_ENDPOINTS.MEMBERS(workflowId), 'POST', { email, role });

export const updateMemberRole = (workflowId: string, userId: string, role: MemberRole) =>
  send<WorkflowMember & MemberChange>(WORKFLOW_SHARING_ENDPOINTS.MEMBER(workflowId, userId), 'PATCH', { role });

export const removeMember = (workflowId: string, userId: string) =>
  send<MemberChange>(WORKFLOW_SHARING_ENDPOINTS.MEMBER(workflowId, userId), 'DELETE');

export const transferOwnership = (workflowId: string, userId: string) =>
  send<OwnershipTransfer>(WORKFLOW_SHARING_ENDPOINTS.TRANSFER(workflowId), 'POST', { userId });

export const searchUsers = async (query: string): Promise<SharingUser[]> =>
  (await send<{ users: SharingUser[] }>(`${WORKFLOW_SHARING_ENDPOINTS.USERS}?${new URLSearchParams({ query })}`, 'GET')).users;
