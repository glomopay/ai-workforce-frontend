import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { fetchWorkflow } from '../apis/workflow-editor.api';
import { workflowQueryOptions } from '../apis/workflow-editor.queries';
import { AccessChangedToast } from '../components/access-changed-toast';
import { ACCESS_TOAST_DURATION } from '../constants/workflow-editor.constants';
import { pickAccess } from '../utils/workflow-access';

import { workflowsQueryOptions } from '@/features/workflows/public';

// Takes the caller's access from a fresh GET but keeps the version the canvas saves against, which a refetch must never move.
export const useRefreshWorkflowAccess = (workflowId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => fetchWorkflow(workflowId),
    onSuccess: (fresh) => {
      const previous = queryClient.getQueryData(workflowQueryOptions(workflowId).queryKey);
      queryClient.setQueryData(
        workflowQueryOptions(workflowId).queryKey,
        (workflow) =>
          workflow && { ...workflow, ...pickAccess(fresh), name: fresh.name, description: fresh.description, credentials: fresh.credentials },
      );
      void queryClient.invalidateQueries({ queryKey: workflowsQueryOptions.queryKey });
      if (previous && previous.role !== fresh.role)
        toast.custom(() => <AccessChangedToast previous={previous} next={fresh} />, { duration: ACCESS_TOAST_DURATION });
    },
    throwOnError: true,
  });
};
