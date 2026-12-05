import { FC } from 'react';

import { WORKFLOW_ROLE_LABELS, WorkflowRole } from '@/features/workflows/public';

interface RoleChipProps {
  role: WorkflowRole;
}

export const RoleChip: FC<RoleChipProps> = ({ role }) => (
  <span className='text-muted-foreground shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase'>
    {WORKFLOW_ROLE_LABELS[role]}
  </span>
);
