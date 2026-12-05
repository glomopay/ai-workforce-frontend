import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useRefreshOnPermissionDenied } from './use-refresh-on-permission-denied';
import { saveWorkflow } from '../apis/workflow-editor.api';
import { workflowQueryOptions } from '../apis/workflow-editor.queries';
import { SaveWorkflowInput } from '../types/workflow-editor.types';
import { keepCredentials } from '../utils/workflow-access';

import { workflowsQueryOptions } from '@/features/workflows/public';

export const useSaveWorkflow = (workflowId: string) => {
  const queryClient = useQueryClient();
  const refreshOnPermissionDenied = useRefreshOnPermissionDenied(workflowId);

  return useMutation({
    mutationFn: (input: SaveWorkflowInput) => saveWorkflow(workflowId, input),
    onSuccess: (workflow) => {
      queryClient.setQueryData(workflowQueryOptions(workflowId).queryKey, keepCredentials(workflow));
      void queryClient.invalidateQueries({ queryKey: workflowsQueryOptions.queryKey });
    },
    onError: refreshOnPermissionDenied,
  });
};
