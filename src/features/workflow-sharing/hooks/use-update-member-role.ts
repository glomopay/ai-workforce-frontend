import { useMutation } from '@tanstack/react-query';

import { useMemberMutationOptions } from './use-member-mutation-options';
import { useSharing } from './use-sharing';
import { updateMemberRole } from '../apis/workflow-sharing.api';
import { MemberRole } from '../types/workflow-sharing.types';

export const useUpdateMemberRole = (userId: string) => {
  const { workflow } = useSharing();
  const { updateMembers, options } = useMemberMutationOptions();

  return useMutation({
    mutationFn: (role: MemberRole) => updateMemberRole(workflow.id, userId, role),
    onSuccess: ({ role }) => updateMembers((members) => members.map((member) => (member.user.id === userId ? { ...member, role } : member))),
    ...options,
  });
};
