import { FC } from 'react';
import { RadioGroup } from 'radix-ui';

import { WORKFLOW_OWNERSHIP_FILTERS } from '../constants/workflows.constants';
import { WorkflowOwnershipFilter } from '../types/workflows.types';

interface OwnershipFilterProps {
  value: WorkflowOwnershipFilter;
  counts: Record<WorkflowOwnershipFilter, number>;
  onChange: (value: WorkflowOwnershipFilter) => void;
}

const FILTERS = Object.keys(WORKFLOW_OWNERSHIP_FILTERS) as WorkflowOwnershipFilter[];

// A pill slides under the picked filter; arrow keys move between them.
export const OwnershipFilter: FC<OwnershipFilterProps> = ({ value, counts, onChange }) => (
  <RadioGroup.Root
    value={value}
    aria-label='Show workflows'
    orientation='horizontal'
    onValueChange={(next) => onChange(next as WorkflowOwnershipFilter)}
    className='bg-background/60 relative grid grid-cols-3 rounded-lg border p-0.5'>
    <span
      aria-hidden
      style={{ transform: `translateX(${FILTERS.indexOf(value) * 100}%)` }}
      className='bg-primary/20 shadow-primary/40 absolute inset-y-0.5 left-0.5 w-[calc((100%-0.25rem)/3)] rounded-md shadow-[0_0_14px] ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:transition-transform motion-safe:duration-500'
    />
    {FILTERS.map((filter) => (
      <RadioGroup.Item
        key={filter}
        value={filter}
        className='text-muted-foreground hover:text-foreground data-[state=checked]:text-foreground focus-visible:ring-ring/60 relative flex items-center justify-center gap-1.5 rounded-md px-3 py-1 font-mono text-[10px] tracking-widest whitespace-nowrap uppercase transition-colors outline-none focus-visible:ring-2'>
        {WORKFLOW_OWNERSHIP_FILTERS[filter]}
        <span className='text-primary-soft'>{counts[filter]}</span>
      </RadioGroup.Item>
    ))}
  </RadioGroup.Root>
);
