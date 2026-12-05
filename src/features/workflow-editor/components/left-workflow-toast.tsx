import { FC } from 'react';
import { LogOut } from 'lucide-react';

import { CornerMarks } from '@/shared/components/public';

interface LeftWorkflowToastProps {
  workflowName: string;
  ownerName: string;
  wasSwitchedOff: boolean;
}

export const LeftWorkflowToast: FC<LeftWorkflowToastProps> = ({ workflowName, ownerName, wasSwitchedOff }) => (
  <div
    role='status'
    className='bg-popover/85 border-primary-soft/30 shadow-primary/30 relative flex w-(--width) items-center gap-3.5 overflow-hidden rounded-xl border px-5 py-4 shadow-[0_0_40px] backdrop-blur-xl'>
    <CornerMarks />
    <span className='bg-secondary flex size-9 shrink-0 items-center justify-center rounded-full border'>
      <LogOut className='text-primary-soft size-4' />
    </span>
    <div className='flex min-w-0 flex-col gap-1'>
      <span className='text-primary-soft font-mono text-[10px] tracking-widest uppercase'>You left a workflow</span>
      <span className='truncate text-sm font-semibold tracking-tight'>{workflowName}</span>
      <span className='text-muted-foreground text-xs leading-snug'>
        {ownerName} can add you again.{wasSwitchedOff && ' It ran as you, so it was switched off.'}
      </span>
    </div>
  </div>
);
