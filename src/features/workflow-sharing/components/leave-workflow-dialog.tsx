import { FC, useState } from 'react';
import { LogOut } from 'lucide-react';

import { useLeaveWorkflow } from '../hooks/use-leave-workflow';
import { useSharing } from '../hooks/use-sharing';
import { WorkflowMemberError } from '../errors/workflow-member.error';
import { memberErrorMessage } from '../utils/member-error-message';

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

export const LeaveWorkflowDialog: FC = () => {
  const [open, setOpen] = useState(false);
  const { workflow, currentUserId } = useSharing();
  const { mutate: leave, isPending, error } = useLeaveWorkflow();
  const runsAsYou = workflow.activatedBy?.id === currentUserId;

  return (
    <Dialog open={open} onOpenChange={(next) => !isPending && setOpen(next)}>
      <DialogTrigger asChild>
        <Button variant='ghost' size='sm' className='text-muted-foreground hover:text-destructive'>
          <LogOut />
          Leave
        </Button>
      </DialogTrigger>
      <DialogContent showCloseButton={!isPending}>
        <DialogHeader>
          <span className='text-destructive font-mono text-[10px] tracking-widest uppercase'>Leave workflow</span>
          <DialogTitle>Leave {workflow.name}?</DialogTitle>
          <DialogDescription>
            You lose access right away, including its runs and their outputs. {workflow.owner.name} can add you again.
            {runsAsYou && ' It runs as you, so leaving switches it off.'}
          </DialogDescription>
        </DialogHeader>
        {error && (
          <p role='alert' className='text-destructive text-xs leading-snug'>
            {error instanceof WorkflowMemberError && error.code === 'WORKFLOW_MEMBER_IS_OWNER'
              ? 'You own this workflow now. Transfer ownership before you leave.'
              : memberErrorMessage(error)}
          </p>
        )}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant='ghost' disabled={isPending}>
              Stay
            </Button>
          </DialogClose>
          <Button variant='destructive' disabled={isPending} aria-busy={isPending} onClick={() => leave()}>
            {isPending ? (
              <>
                <PulseSpinner />
                Leaving…
              </>
            ) : (
              <>
                <LogOut />
                Leave workflow
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
