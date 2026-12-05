import { useMutation } from '@tanstack/react-query';

import { useMemberMutationOptions } from './use-member-mutation-options';
import { useSharing } from './use-sharing';
import { transferOwnership } from '../apis/workflow-sharing.api';

// The backend lists the owner first; the old owner follows as an Editor.
export const useTransferOwnership = () => {
  const { workflow } = useSharing();
  const { updateMembers, options } = useMemberMutationOptions();

  return useMutation({
    mutationFn: (userId: string) => transferOwnership(workflow.id, userId),
    onSuccess: ({ owner, previousOwner }) =>
      updateMembers((members) => [
        owner,
        previousOwner,
        ...members.filter(({ user }) => user.id !== owner.user.id && user.id !== previousOwner.user.id),
      ]),
    ...options,
  });
};
