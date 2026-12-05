import { FC } from 'react';

import { WorkflowSummary } from '../types/workflows.types';

interface WorkflowsListStatusProps {
  workflows: WorkflowSummary[];
}

export const WorkflowsListStatus: FC<WorkflowsListStatusProps> = ({ workflows }) => (
  <span className='text-muted-foreground flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase'>
    <span className='bg-primary-soft size-1.5 rounded-full' />
    {workflows.length} {workflows.length === 1 ? 'workflow' : 'workflows'} · {workflows.filter((workflow) => workflow.activeVersionId).length}{' '}
    published
  </span>
);
