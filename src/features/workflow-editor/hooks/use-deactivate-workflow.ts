import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useRefreshOnPermissionDenied } from './use-refresh-on-permission-denied';
import { deactivateWorkflow } from '../apis/workflow-editor.api';
import { workflowQueryOptions } from '../apis/workflow-editor.queries';
import { pickAccess } from '../utils/workflow-access';

import { WorkflowPermissionDeniedError, workflowsQueryOptions } from '@/features/workflows/public';

export const useDeactivateWorkflow = (workflowId: string) => {
  const queryClient = useQueryClient();
  const refreshOnPermissionDenied = useRefreshOnPermissionDenied(workflowId);

  return useMutation({
    mutationFn: () => deactivateWorkflow(workflowId),
    onSuccess: (deactivated) => {
      queryClient.setQueryData(workflowQueryOptions(workflowId).queryKey, (workflow) => workflow && { ...workflow, ...pickAccess(deactivated) });
      void queryClient.invalidateQueries({ queryKey: workflowsQueryOptions.queryKey });
    },
    onError: refreshOnPermissionDenied,
    throwOnError: (error) => !(error instanceof WorkflowPermissionDeniedError),
  });
};
