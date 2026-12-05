// The backend answers the same for a missing workflow and one the caller isn't a member of.
export class WorkflowNotFoundError extends Error {
  constructor() {
    super('Workflow not found');
    this.name = 'WorkflowNotFoundError';
  }
}
