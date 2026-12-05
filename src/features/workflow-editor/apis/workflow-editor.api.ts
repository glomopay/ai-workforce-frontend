import { WORKFLOW_EDITOR_ENDPOINTS } from '../constants/workflow-editor.constants';
import { CredentialNeedsReconnectError } from '../errors/credential-needs-reconnect.error';
import { CredentialsNotUsableError } from '../errors/credentials-not-usable.error';
import { ExecutionNotFoundError } from '../errors/execution-not-found.error';
import { InvalidWorkflowError } from '../errors/invalid-workflow.error';
import { WorkflowConflictError } from '../errors/workflow-conflict.error';
import { WorkflowHasIssuesError } from '../errors/workflow-has-issues.error';
import {
  SaveWorkflowInput,
  UpdateWorkflowInput,
  ValidationErrorResponse,
  Workflow,
  WorkflowErrorResponse,
  WorkflowResponse,
  WorkflowNodeType,
  WorkflowVersion,
} from '../types/workflow-editor.types';
import {
  ExecutionFilters,
  NodeRunDetail,
  WorkflowExecution,
  WorkflowExecutionDetail,
  WorkflowExecutionsPage,
} from '../types/workflow-execution.types';
import { AssistantMessage } from '../types/workflow-assistant.types';
import { toExecutionsSearchParams } from '../utils/execution-filters';

import { ValidationError, WorkflowNotFoundError, WorkflowPermissionDeniedError } from '@/features/workflows/public';

export const throwWorkflowError = async (response: Response, request: string): Promise<never> => {
  const body: WorkflowErrorResponse = await response.json();
  if (body.errorCode === 'WORKFLOW_NOT_FOUND') throw new WorkflowNotFoundError();
  if (body.errorCode === 'WORKFLOW_VERSION_CONFLICT') throw new WorkflowConflictError();
  if (body.errorCode === 'INVALID_WORKFLOW_GRAPH') throw new InvalidWorkflowError(body.errors);
  if (body.errorCode === 'WORKFLOW_HAS_ISSUES') throw new WorkflowHasIssuesError(body.errors);
  if (body.errorCode === 'WORKFLOW_PERMISSION_DENIED') throw new WorkflowPermissionDeniedError();
  if (body.errorCode === 'WORKFLOW_CREDENTIALS_NOT_USABLE') throw new CredentialsNotUsableError(body.nodes);
  if (body.errorCode === 'WORKFLOW_CREDENTIAL_NEEDS_RECONNECT') throw new CredentialNeedsReconnectError(body.message);
  if (body.errorCode === 'WORKFLOW_VERSION_NOT_FOUND') throw new Error('This version no longer exists. Reload the workflow and try again.');
  if (body.errorCode === 'WORKFLOW_CREDENTIAL_NOT_FOUND')
    throw new Error('A node uses an account that was deleted or isn’t yours. Pick another one in its node panel.');
  throw new Error(`${request} failed with ${response.status}`);
};

export const fetchWorkflow = async (workflowId: string): Promise<Workflow> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.WORKFLOW(workflowId);
  const response = await fetch(url, { credentials: 'include' });
  if (response.status === 400) throw new WorkflowNotFoundError();
  if (!response.ok) await throwWorkflowError(response, `GET ${url}`);
  return response.json();
};

// Each save creates a version; PATCH /workflows/:id only edits the name and description and ignores a graph.
export const saveWorkflow = async (workflowId: string, input: SaveWorkflowInput): Promise<WorkflowResponse> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.VERSIONS(workflowId);
  const response = await fetch(url, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (response.status === 400) {
    const { errors }: ValidationErrorResponse = await response.json();
    throw new InvalidWorkflowError(
      Object.entries(errors).flatMap(([field, fieldErrors]) => fieldErrors.map((fieldError) => `${field}: ${fieldError}`)),
    );
  }
  if (!response.ok) await throwWorkflowError(response, `POST ${url}`);
  return response.json();
};

export const updateWorkflow = async (workflowId: string, input: UpdateWorkflowInput): Promise<WorkflowResponse> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.WORKFLOW(workflowId);
  const response = await fetch(url, {
    method: 'PATCH',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (response.status === 400) throw new ValidationError((await response.json()).errors);
  if (!response.ok) await throwWorkflowError(response, `PATCH ${url}`);
  return response.json();
};

export const publishWorkflow = async (workflowId: string, versionId: string): Promise<WorkflowResponse> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.ACTIVATE(workflowId);
  const response = await fetch(url, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ versionId }),
  });
  if (!response.ok) await throwWorkflowError(response, `POST ${url}`);
  return response.json();
};

export const deactivateWorkflow = async (workflowId: string): Promise<WorkflowResponse> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.DEACTIVATE(workflowId);
  const response = await fetch(url, { method: 'POST', credentials: 'include' });
  if (!response.ok) await throwWorkflowError(response, `POST ${url}`);
  return response.json();
};

export const fetchWorkflowNodeTypes = async (): Promise<WorkflowNodeType[]> => {
  const response = await fetch(WORKFLOW_EDITOR_ENDPOINTS.NODE_TYPES, { credentials: 'include' });
  if (!response.ok) throw new Error(`GET ${WORKFLOW_EDITOR_ENDPOINTS.NODE_TYPES} failed with ${response.status}`);
  const { nodeTypes } = await response.json();
  return nodeTypes;
};

export const startExecution = async (workflowId: string, versionId: string): Promise<WorkflowExecution> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.EXECUTIONS(workflowId);
  const response = await fetch(url, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ versionId }),
  });
  if (!response.ok) await throwWorkflowError(response, `POST ${url}`);
  return response.json();
};

export const fetchExecutions = async (workflowId: string, filters: ExecutionFilters, cursor: string | null): Promise<WorkflowExecutionsPage> => {
  const url = `${WORKFLOW_EDITOR_ENDPOINTS.EXECUTIONS(workflowId)}?${toExecutionsSearchParams(filters, cursor, Date.now())}`;
  const response = await fetch(url, { credentials: 'include' });
  if (!response.ok) await throwWorkflowError(response, `GET ${url}`);
  return response.json();
};

// A malformed id fails validation with a 400, which is a missing run all the same.
export const fetchExecution = async (executionId: string): Promise<WorkflowExecutionDetail> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.EXECUTION(executionId);
  const response = await fetch(url, { credentials: 'include' });
  if (response.status === 400 || response.status === 404) throw new ExecutionNotFoundError();
  if (!response.ok) throw new Error(`GET ${url} failed with ${response.status}`);
  return response.json();
};

export const fetchWorkflowVersion = async (workflowId: string, versionId: string): Promise<WorkflowVersion> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.VERSION(workflowId, versionId);
  const response = await fetch(url, { credentials: 'include' });
  if (!response.ok) await throwWorkflowError(response, `GET ${url}`);
  return response.json();
};

export const fetchNodeRuns = async (executionId: string, nodeId: string): Promise<NodeRunDetail[]> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.NODE_RUNS(executionId, nodeId);
  const response = await fetch(url, { credentials: 'include' });
  if (!response.ok) throw new Error(`GET ${url} failed with ${response.status}`);
  const { nodeRuns } = await response.json();
  return nodeRuns;
};

export const fetchAssistantMessages = async (workflowId: string): Promise<AssistantMessage[]> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.ASSISTANT_MESSAGES(workflowId);
  const response = await fetch(url, { credentials: 'include' });
  if (!response.ok) await throwWorkflowError(response, `GET ${url}`);
  const { messages } = await response.json();
  return messages;
};

export const clearAssistantMessages = async (workflowId: string): Promise<void> => {
  const url = WORKFLOW_EDITOR_ENDPOINTS.ASSISTANT_MESSAGES(workflowId);
  const response = await fetch(url, { method: 'DELETE', credentials: 'include' });
  if (!response.ok) await throwWorkflowError(response, `DELETE ${url}`);
};
