import { FC } from 'react';

import { MemberConstellation } from './member-constellation';
import { useSharing } from '../hooks/use-sharing';
import { WorkflowMember } from '../types/workflow-sharing.types';

import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';
import { CornerMarks } from '@/shared/components/public';
import { DialogDescription, DialogTitle } from '@/shared/components/ui/dialog';

interface ShareDialogHeaderProps {
  members: WorkflowMember[];
}

export const ShareDialogHeader: FC<ShareDialogHeaderProps> = ({ members }) => {
  const { workflow } = useSharing();
  const canShare = workflow.permissions.includes(WORKFLOW_PERMISSIONS.SHARE);

  return (
    <header className='bg-grid-glow border-primary/25 relative flex items-center gap-4 overflow-hidden border-b px-6 py-4'>
      <CornerMarks />
      <span className='animate-scan via-primary-soft/40 pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent to-transparent' />
      <div className='flex min-w-0 flex-1 flex-col gap-2'>
        <span className='text-primary-soft animate-in fade-in slide-in-from-bottom-1 fill-mode-both flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase duration-500'>
          <span className='bg-primary-soft size-1.5 animate-pulse rounded-full shadow-[0_0_8px_var(--primary-soft)]' />
          Access control · {members.length} {members.length === 1 ? 'member' : 'members'}
        </span>
        <DialogTitle className='animate-in fade-in slide-in-from-bottom-2 fill-mode-both text-2xl leading-tight font-semibold tracking-tight delay-75 duration-500'>
          {canShare ? 'Share ' : 'Who has '}
          <span className='from-primary-soft bg-linear-to-r to-white bg-clip-text text-transparent'>{canShare ? workflow.name : 'access'}</span>
        </DialogTitle>
        <DialogDescription className='animate-in fade-in slide-in-from-bottom-2 fill-mode-both text-xs leading-relaxed delay-150 duration-500'>
          {canShare
            ? 'Find people by name or email and pick what they can do. Each change takes effect right away.'
            : `You can see who has access to ${workflow.name}. ${workflow.owner.name} manages who’s on it.`}
        </DialogDescription>
      </div>
      <MemberConstellation members={members} />
    </header>
  );
};
