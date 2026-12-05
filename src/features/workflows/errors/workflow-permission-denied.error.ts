// The UI gates on `permissions`, so this means the caller's role changed since the workflow loaded.
export class WorkflowPermissionDeniedError extends Error {
  constructor() {
    super('Your access to this workflow changed. The editor now shows what your role allows.');
    this.name = 'WorkflowPermissionDeniedError';
  }
}
