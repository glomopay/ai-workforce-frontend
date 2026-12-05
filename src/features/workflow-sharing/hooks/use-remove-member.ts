import { useMutation } from '@tanstack/react-query';

import { useMemberMutationOptions } from './use-member-mutation-options';
import { useSharing } from './use-sharing';
import { removeMember } from '../apis/workflow-sharing.api';

export const useRemoveMember = (userId: string) => {
  const { workflow } = useSharing();
  const { updateMembers, options } = useMemberMutationOptions();

  return useMutation({
    mutationFn: () => removeMember(workflow.id, userId),
    onSuccess: () => updateMembers((members) => members.filter((member) => member.user.id !== userId)),
    ...options,
  });
};
