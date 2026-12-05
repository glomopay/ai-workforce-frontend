import { FC, useState } from 'react';
import { UserMinus, X } from 'lucide-react';

import { useRemoveMember } from '../hooks/use-remove-member';
import { useSharing } from '../hooks/use-sharing';
import { SharingUser } from '../types/workflow-sharing.types';
import { describeDeactivation } from '../utils/describe-deactivation';
import { memberErrorMessage } from '../utils/member-error-message';

import { PulseSpinner } from '@/shared/components/public';
import { Button } from '@/shared/components/ui/button';

interface RemoveMemberButtonProps {
  user: SharingUser;
}

// Confirms in place, so removing someone never stacks a second dialog on the share surface.
export const RemoveMemberButton: FC<RemoveMemberButtonProps> = ({ user }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const { workflow, announce, onAccessChange } = useSharing();
  const { mutate: remove, isPending, error } = useRemoveMember(user.id);

  const confirm = () =>
    remove(undefined, {
      onSuccess: (change) => {
        announce(`${user.name} no longer has access.${describeDeactivation(change, workflow.activatedBy)}`);
        onAccessChange(change);
      },
    });

  if (!isConfirming)
    return (
      <Button
        variant='ghost'
        size='icon-sm'
        aria-label={`Remove ${user.name}`}
        className='text-muted-foreground'
        onClick={() => setIsConfirming(true)}>
        <UserMinus />
      </Button>
    );

  return (
    <div className='animate-in fade-in slide-in-from-right-2 flex flex-col items-end gap-1 duration-300'>
      <div className='flex items-center gap-1'>
        <Button variant='ghost' size='icon-sm' aria-label='Keep access' disabled={isPending} onClick={() => setIsConfirming(false)}>
          <X />
        </Button>
        <Button variant='destructive' size='sm' autoFocus disabled={isPending} aria-busy={isPending} onClick={confirm}>
          {isPending ? <PulseSpinner /> : <UserMinus />}
          Remove
        </Button>
      </div>
      {error && (
        <p role='alert' className='text-destructive max-w-48 text-right text-xs leading-snug'>
          {memberErrorMessage(error)}
        </p>
      )}
    </div>
  );
};
