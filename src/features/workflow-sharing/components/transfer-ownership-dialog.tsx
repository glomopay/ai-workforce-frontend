import { FC, useState } from 'react';
import { Crown } from 'lucide-react';
import { RadioGroup } from 'radix-ui';

import { MemberAvatar } from './member-avatar';
import { TransferSummary } from './transfer-summary';
import { useSharing } from '../hooks/use-sharing';
import { useTransferOwnership } from '../hooks/use-transfer-ownership';
import { WorkflowMember } from '../types/workflow-sharing.types';
import { memberErrorMessage } from '../utils/member-error-message';

import { WORKFLOW_ROLE_LABELS } from '@/features/workflows/public';
import { PulseSpinner } from '@/shared/components/public';
import { Button } from '@/shared/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog';

interface TransferOwnershipDialogProps {
  members: WorkflowMember[];
}

// Ownership only goes to an existing member. Once it lands, the share surface shows the crown travelling to them.
export const TransferOwnershipDialog: FC<TransferOwnershipDialogProps> = ({ members }) => {
  const [open, setOpen] = useState(false);
  const [targetId, setTargetId] = useState<string>();
  const { workflow, announce, onAccessChange } = useSharing();
  const { mutate: transfer, isPending, error, reset } = useTransferOwnership();
  const candidates = members.filter(({ role }) => role !== 'OWNER');
  const target = candidates.find(({ user }) => user.id === targetId)?.user;

  const onOpenChange = (next: boolean) => {
    if (isPending) return;
    reset();
    setTargetId(undefined);
    setOpen(next);
  };

  const confirm = (userId: string) =>
    transfer(userId, {
      onSuccess: ({ owner }) => {
        setOpen(false);
        announce(`${owner.user.name} now owns ${workflow.name}. You’re an Editor.`);
        onAccessChange({ workflowDeactivated: false });
      },
    });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant='ghost' size='sm' className='text-muted-foreground'>
          <Crown className='text-primary-soft' />
          Transfer ownership
        </Button>
      </DialogTrigger>
      <DialogContent showCloseButton={!isPending} className='sm:max-w-md'>
        <DialogHeader>
          <span className='text-primary-soft font-mono text-[10px] tracking-widest uppercase'>Transfer ownership</span>
          <DialogTitle>Who should own {workflow.name}?</DialogTitle>
          <DialogDescription>Only one person owns a workflow. Pick someone who already has access.</DialogDescription>
        </DialogHeader>
        {candidates.length ? (
          <RadioGroup.Root
            value={targetId ?? ''}
            onValueChange={setTargetId}
            aria-label='New owner'
            className='flex max-h-52 flex-col gap-1 overflow-y-auto'>
            {candidates.map(({ user, role }) => (
              <RadioGroup.Item
                key={user.id}
                value={user.id}
                className='data-[state=checked]:border-primary-soft/50 data-[state=checked]:bg-primary/10 data-[state=checked]:shadow-primary/30 focus-visible:ring-ring/60 flex items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-left transition-all outline-none focus-visible:ring-2 data-[state=checked]:shadow-[0_0_18px]'>
                <MemberAvatar user={user} className='size-7' />
                <span className='flex min-w-0 flex-1 flex-col'>
                  <span className='truncate text-sm'>{user.name}</span>
                  <span className='text-muted-foreground truncate text-xs'>{user.email}</span>
                </span>
                <span className='text-muted-foreground font-mono text-[10px] tracking-widest uppercase'>{WORKFLOW_ROLE_LABELS[role]}</span>
                <RadioGroup.Indicator className='text-primary-soft animate-in zoom-in-50 duration-300'>
                  <Crown className='size-3.5' />
                </RadioGroup.Indicator>
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        ) : (
          <p className='text-muted-foreground rounded-lg border border-dashed p-4 text-xs leading-snug'>
            No one else has access yet. Add someone first: ownership can only go to a member.
          </p>
        )}
        {target && <TransferSummary key={target.id} target={target} />}
        {error && (
          <p role='alert' className='text-destructive text-xs leading-snug'>
            {memberErrorMessage(error)}
          </p>
        )}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant='ghost' disabled={isPending}>
              Cancel
            </Button>
          </DialogClose>
          <Button disabled={!target || isPending} aria-busy={isPending} onClick={() => target && confirm(target.id)}>
            {isPending ? (
              <>
                <PulseSpinner />
                Transferring…
              </>
            ) : (
              <>
                <Crown />
                {target ? `Transfer to ${target.name}` : 'Transfer'}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
