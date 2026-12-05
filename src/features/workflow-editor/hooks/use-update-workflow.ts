import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useRefreshOnPermissionDenied } from './use-refresh-on-permission-denied';
import { updateWorkflow } from '../apis/workflow-editor.api';
import { workflowQueryOptions } from '../apis/workflow-editor.queries';
import { UpdateWorkflowInput } from '../types/workflow-editor.types';
import { pickAccess } from '../utils/workflow-access';

import { ValidationError, WorkflowPermissionDeniedError, workflowsQueryOptions } from '@/features/workflows/public';

// The cached version is the one the canvas draft saves against, so only the unversioned fields are taken from the response.
export const useUpdateWorkflow = (workflowId: string) => {
  const queryClient = useQueryClient();
  const refreshOnPermissionDenied = useRefreshOnPermissionDenied(workflowId);

  return useMutation({
    mutationFn: (input: UpdateWorkflowInput) => updateWorkflow(workflowId, input),
    onSuccess: (updated) => {
      const { id, name, description, latestVersion, activeVersionId, createdAt, updatedAt, role, owner } = updated;
      queryClient.setQueryData(
        workflowQueryOptions(workflowId).queryKey,
        (workflow) => workflow && { ...workflow, ...pickAccess(updated), name, description, updatedAt },
      );
      queryClient.setQueryData(
        workflowsQueryOptions.queryKey,
        (workflows) =>
          workflows && [
            { id, name, description, latestVersion, activeVersionId, createdAt, updatedAt, role, owner },
            ...workflows.filter((workflow) => workflow.id !== id),
          ],
      );
    },
    onError: refreshOnPermissionDenied,
    throwOnError: (error) => !(error instanceof ValidationError || error instanceof WorkflowPermissionDeniedError),
  });
};
