import { useMutation } from '@tanstack/react-query';

import { useMemberMutationOptions } from './use-member-mutation-options';
import { useSharing } from './use-sharing';
import { addMember } from '../apis/workflow-sharing.api';
import { MemberRole } from '../types/workflow-sharing.types';

export const useAddMember = () => {
  const { workflow } = useSharing();
  const { updateMembers, options } = useMemberMutationOptions();

  return useMutation({
    mutationFn: ({ email, role }: { email: string; role: MemberRole }) => addMember(workflow.id, email, role),
    onSuccess: (member) => updateMembers((members) => [...members, member]),
    ...options,
  });
};
