import { useRefreshWorkflowAccess } from './use-refresh-workflow-access';

import { WorkflowPermissionDeniedError } from '@/features/workflows/public';

// A 403 means the role changed elsewhere, so the editor reloads access and re-renders what the new role allows.
export const useRefreshOnPermissionDenied = (workflowId: string) => {
  const { mutate: refreshAccess } = useRefreshWorkflowAccess(workflowId);

  return (error: Error) => {
    if (error instanceof WorkflowPermissionDeniedError) refreshAccess();
  };
};
