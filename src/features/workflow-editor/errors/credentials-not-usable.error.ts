import { WorkflowHasIssuesError } from './workflow-has-issues.error';
import { LockedNode } from '../types/workflow-editor.types';

// A run, publish or save that would use someone else's account. It blocks like any other issue, so nodes light up the same way.
export class CredentialsNotUsableError extends WorkflowHasIssuesError {
  readonly nodeIds: string[];

  constructor(nodes: LockedNode[]) {
    super(nodes.map(({ nodeName }) => `node "${nodeName}" uses an account that isn’t yours. Switch it to your own in its panel.`));
    this.name = 'CredentialsNotUsableError';
    this.nodeIds = nodes.map(({ nodeId }) => nodeId);
  }
}
