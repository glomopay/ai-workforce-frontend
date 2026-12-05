import { FC } from 'react';
import { PowerOff } from 'lucide-react';

import { PowerDownBurst } from './power-down-burst';
import { DEACTIVATED_TOAST_DURATION } from '../constants/workflow-editor.constants';

import { WorkflowPerson } from '@/features/workflows/public';
import { CornerMarks } from '@/shared/components/public';

interface DeactivatedToastProps {
  workflowName: string;
  activatedBy: WorkflowPerson | null;
}

// A membership change took away the publisher's right to run it, so the backend switched the workflow off.
export const DeactivatedToast: FC<DeactivatedToastProps> = ({ workflowName, activatedBy }) => (
  <div
    role='alert'
    className='bg-popover/90 border-destructive/40 shadow-destructive/20 relative flex w-(--width) items-center gap-3.5 overflow-hidden rounded-xl border px-5 py-4 shadow-[0_0_48px] backdrop-blur-xl'>
    <CornerMarks />
    <span className='relative flex size-9 shrink-0 items-center justify-center'>
      <span className='absolute inset-3'>
        <PowerDownBurst />
      </span>
      <span className='border-destructive/40 bg-destructive/10 absolute inset-0 rounded-full border' />
      <PowerOff className='text-destructive relative size-4' />
    </span>
    <div className='flex min-w-0 flex-col gap-1'>
      <span className='text-destructive font-mono text-[10px] tracking-widest uppercase'>Workflow switched off</span>
      <span className='truncate text-sm font-semibold tracking-tight'>{workflowName}</span>
      <span className='text-muted-foreground text-xs leading-snug'>
        It ran as {activatedBy?.name ?? 'the member you changed'}, who can no longer run it. Publish it again to run it as yourself.
      </span>
    </div>
    <span
      className='bg-destructive/60 animate-drain absolute inset-x-0 bottom-0 h-px origin-left'
      style={{ animationDuration: `${DEACTIVATED_TOAST_DURATION}ms` }}
    />
  </div>
);
