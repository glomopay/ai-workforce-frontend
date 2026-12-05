import { FC } from 'react';

import { RoleSwitch } from './role-switch';
import { useSharing } from '../hooks/use-sharing';
import { useUpdateMemberRole } from '../hooks/use-update-member-role';
import { MemberRole, SharingUser } from '../types/workflow-sharing.types';
import { describeDeactivation } from '../utils/describe-deactivation';
import { memberErrorMessage } from '../utils/member-error-message';

import { WORKFLOW_ROLE_LABELS } from '@/features/workflows/public';

interface MemberRoleControlProps {
  user: SharingUser;
  role: MemberRole;
}

export const MemberRoleControl: FC<MemberRoleControlProps> = ({ user, role }) => {
  const { workflow, announce, onAccessChange } = useSharing();
  const { mutate: updateRole, isPending, error } = useUpdateMemberRole(user.id);

  const change = (nextRole: MemberRole) =>
    updateRole(nextRole, {
      onSuccess: (change) => {
        announce(`${user.name} is now ${WORKFLOW_ROLE_LABELS[nextRole].toLowerCase()}.${describeDeactivation(change, workflow.activatedBy)}`);
        onAccessChange(change);
      },
    });

  return (
    <div className='flex flex-col items-end gap-1'>
      <RoleSwitch value={role} label={`Role for ${user.name}`} isPending={isPending} onChange={change} />
      {error && (
        <p role='alert' className='text-destructive max-w-48 text-right text-xs leading-snug'>
          {memberErrorMessage(error)}
        </p>
      )}
    </div>
  );
};
