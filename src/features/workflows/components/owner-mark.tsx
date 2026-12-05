import { FC } from 'react';

import { WorkflowPerson } from '../types/workflows.types';

interface OwnerMarkProps {
  owner: WorkflowPerson;
}

// Summaries carry no avatar, so the owner shows as a monogram.
export const OwnerMark: FC<OwnerMarkProps> = ({ owner }) => (
  <span className='text-muted-foreground flex items-center gap-1.5 text-xs'>
    <span aria-hidden className='bg-secondary text-foreground flex size-4 items-center justify-center rounded-full border text-[9px] font-medium'>
      {owner.name[0]}
    </span>
    {owner.name}
  </span>
);
