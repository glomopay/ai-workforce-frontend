import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useRefreshOnPermissionDenied } from './use-refresh-on-permission-denied';
import { publishWorkflow } from '../apis/workflow-editor.api';
import { workflowQueryOptions } from '../apis/workflow-editor.queries';
import { pickAccess } from '../utils/workflow-access';

import { workflowsQueryOptions } from '@/features/workflows/public';

// Only access and the published pointer are taken from the response: the editor keeps saving against the version it loaded.
export const usePublishWorkflow = (workflowId: string) => {
  const queryClient = useQueryClient();
  const refreshOnPermissionDenied = useRefreshOnPermissionDenied(workflowId);

  return useMutation({
    mutationFn: (versionId: string) => publishWorkflow(workflowId, versionId),
    onSuccess: (published) => {
      queryClient.setQueryData(workflowQueryOptions(workflowId).queryKey, (workflow) => workflow && { ...workflow, ...pickAccess(published) });
      void queryClient.invalidateQueries({ queryKey: workflowsQueryOptions.queryKey });
    },
    onError: refreshOnPermissionDenied,
  });
};
