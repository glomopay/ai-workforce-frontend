import { useQueryClient } from '@tanstack/react-query';

import { useSharing } from './use-sharing';
import { membersQueryOptions } from '../apis/workflow-sharing.queries';
import { WorkflowMemberError } from '../errors/workflow-member.error';
import { WorkflowMember } from '../types/workflow-sharing.types';

import { ValidationError } from '@/features/workflows/public';

// Every member change writes its response into the list, then refetches it. A refused change means the list or the
// caller's access was stale, so both reload; anything unexpected goes to the error boundary.
export const useMemberMutationOptions = () => {
  const queryClient = useQueryClient();
  const { workflow, onAccessChange } = useSharing();
  const { queryKey } = membersQueryOptions(workflow.id);

  return {
    updateMembers: (update: (members: WorkflowMember[]) => WorkflowMember[]) => {
      queryClient.setQueryData(queryKey, (members) => members && update(members));
      void queryClient.invalidateQueries({ queryKey });
    },
    options: {
      onError: (error: Error) => {
        if (!(error instanceof WorkflowMemberError)) return;
        void queryClient.invalidateQueries({ queryKey });
        if (error.code === 'WORKFLOW_PERMISSION_DENIED' || error.code === 'WORKFLOW_MEMBER_IS_OWNER') onAccessChange({ workflowDeactivated: false });
      },
      throwOnError: (error: Error) => !(error instanceof WorkflowMemberError || error instanceof ValidationError),
    },
  };
};
