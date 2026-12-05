import { useMutation } from '@tanstack/react-query';

import { useMemberMutationOptions } from './use-member-mutation-options';
import { useSharing } from './use-sharing';
import { removeMember } from '../apis/workflow-sharing.api';

// Leaving is a DELETE of your own row. The member list isn't written: the workflow answers 404 from here on.
export const useLeaveWorkflow = () => {
  const { workflow, currentUserId, onLeft } = useSharing();
  const { options } = useMemberMutationOptions();

  return useMutation({
    mutationFn: () => removeMember(workflow.id, currentUserId),
    onSuccess: onLeft,
    ...options,
  });
};
