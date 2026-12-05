import { LockedNode, NodeCredentials, WorkflowCredentialRef, WorkflowNode } from '../types/workflow-editor.types';

// The first credential on a node that belongs to someone else. Credentials the caller picked are theirs, so unlisted ones are usable.
export const findLockedCredential = (nodeCredentials: NodeCredentials, credentials: WorkflowCredentialRef[]): WorkflowCredentialRef | undefined =>
  Object.values(nodeCredentials)
    .map(({ id }) => credentials.find((credential) => credential.id === id))
    .find((credential) => credential && !credential.usable);

// Running or publishing as the caller fails on these nodes, so the editor stops before asking the backend.
export const findLockedNodes = (nodes: WorkflowNode[], credentials: WorkflowCredentialRef[]): LockedNode[] =>
  nodes.filter((node) => findLockedCredential(node.credentials, credentials)).map(({ id, name }) => ({ nodeId: id, nodeName: name }));
