import { FC } from 'react';
import { Link } from '@tanstack/react-router';
import { ChevronRight, Users } from 'lucide-react';

import { OwnerMark } from './owner-mark';
import { WORKFLOW_ROLE_LABELS } from '../constants/workflows.constants';
import { WorkflowSummary } from '../types/workflows.types';

import { cn } from '@/shared/utils/cn';

interface WorkflowListItemProps {
  workflow: WorkflowSummary;
  isShared: boolean;
}

// Shared workflows carry a faint rail and their owner, so they read apart from your own at a glance.
export const WorkflowListItem: FC<WorkflowListItemProps> = ({ workflow, isShared }) => (
  <Link
    to='/workflows/$workflowId'
    params={{ workflowId: workflow.id }}
    className={cn(
      'group hover:border-primary-soft/40 hover:bg-primary/5 relative flex items-center gap-4 overflow-hidden rounded-lg border px-5 py-4 transition-colors',
      isShared && 'border-dashed',
    )}>
    {isShared && <span aria-hidden className='from-primary-soft/60 absolute inset-y-0 left-0 w-px bg-linear-to-b to-transparent' />}
    <span className={workflow.activeVersionId ? 'bg-primary-soft size-1.5 rounded-full' : 'bg-muted-foreground/40 size-1.5 rounded-full'} />
    <div className='flex min-w-0 flex-1 flex-col gap-1'>
      <span className='truncate text-sm font-medium'>{workflow.name}</span>
      <span className='text-muted-foreground font-mono text-[10px] tracking-widest uppercase'>
        {workflow.activeVersionId ? 'Published' : 'Not published'} · v{workflow.latestVersion} · Updated{' '}
        {new Date(workflow.updatedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
      </span>
    </div>
    {isShared && (
      <span className='flex items-center gap-3'>
        <Users className='text-primary-soft size-3.5' aria-label='Shared with you by' />
        <OwnerMark owner={workflow.owner} />
      </span>
    )}
    <span
      className={cn(
        'shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase',
        isShared ? 'text-muted-foreground' : 'border-primary-soft/30 text-primary-soft',
      )}>
      {WORKFLOW_ROLE_LABELS[workflow.role]}
    </span>
    <ChevronRight className='text-muted-foreground group-hover:text-primary-soft size-4 transition-colors' />
  </Link>
);
