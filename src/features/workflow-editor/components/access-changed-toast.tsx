import { FC } from 'react';
import { ShieldCheck } from 'lucide-react';

import { ACCESS_TOAST_DURATION } from '../constants/workflow-editor.constants';
import { Workflow } from '../types/workflow-editor.types';

import { WORKFLOW_PERMISSIONS, WORKFLOW_ROLE_LABELS, WorkflowPermission } from '@/features/workflows/public';
import { CornerMarks } from '@/shared/components/public';

const ABILITIES: [WorkflowPermission, string][] = [
  [WORKFLOW_PERMISSIONS.UPDATE, 'edit'],
  [WORKFLOW_PERMISSIONS.EXECUTE, 'run'],
  [WORKFLOW_PERMISSIONS.ACTIVATE, 'publish'],
  [WORKFLOW_PERMISSIONS.SHARE, 'share'],
];

const ABILITY_LIST = new Intl.ListFormat('en', { type: 'conjunction' });

interface AccessChangedToastProps {
  previous: Workflow;
  next: Workflow;
}

// Someone changed the caller's role: say the new role, what it allows, and whether the change switched the workflow off.
export const AccessChangedToast: FC<AccessChangedToastProps> = ({ previous, next }) => {
  const abilities = ABILITIES.filter(([permission]) => next.permissions.includes(permission)).map(([, ability]) => ability);
  const wasSwitchedOff = previous.activeVersionId !== null && next.activeVersionId === null;

  return (
    <div
      role='status'
      className='bg-popover/85 border-primary-soft/30 shadow-primary/40 relative flex w-(--width) items-center gap-3.5 overflow-hidden rounded-xl border px-5 py-4 shadow-[0_0_48px] backdrop-blur-xl'>
      <CornerMarks />
      <span className='animate-sweep via-primary-soft/20 pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent to-transparent' />
      <span className='bg-primary/20 border-primary-soft/50 shadow-primary/60 relative flex size-9 shrink-0 items-center justify-center rounded-full border shadow-[0_0_18px]'>
        <span className='border-primary-soft animate-ring-burst absolute inset-0 rounded-full border' />
        <ShieldCheck className='text-primary-soft size-4' />
      </span>
      <div className='flex min-w-0 flex-col gap-1'>
        <span className='text-primary-soft font-mono text-[10px] tracking-widest uppercase'>
          Your access changed · {WORKFLOW_ROLE_LABELS[previous.role]} → {WORKFLOW_ROLE_LABELS[next.role]}
        </span>
        <span className='text-sm leading-snug font-semibold tracking-tight'>
          {abilities.length ? `You can now ${ABILITY_LIST.format(['view', ...abilities])}.` : 'You can view it, its runs and their outputs.'}
        </span>
        {wasSwitchedOff && <span className='text-muted-foreground text-xs'>The change switched {next.name} off.</span>}
      </div>
      <span
        className='from-primary to-primary-soft animate-drain absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r'
        style={{ animationDuration: `${ACCESS_TOAST_DURATION}ms` }}
      />
    </div>
  );
};
