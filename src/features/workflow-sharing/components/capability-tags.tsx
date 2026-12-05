import { FC } from 'react';

import { CAPABILITIES, ROLE_CAPABILITIES } from '../constants/workflow-sharing.constants';

import { WorkflowRole } from '@/features/workflows/public';
import { cn } from '@/shared/utils/cn';

const RIPPLE_STEP_MS = 70;

interface CapabilityTagsProps {
  role: WorkflowRole;
}

// On a role change the tags light up or dim one after another, rippling out from the role chip.
export const CapabilityTags: FC<CapabilityTagsProps> = ({ role }) => {
  const granted: readonly string[] = ROLE_CAPABILITIES[role];

  return (
    <span className='flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase'>
      <span className='sr-only'>Can {granted.join(', ').toLowerCase()}</span>
      {CAPABILITIES.map((capability, index) => (
        <span
          key={capability}
          aria-hidden
          style={{ transitionDelay: `${(CAPABILITIES.length - index) * RIPPLE_STEP_MS}ms` }}
          className={cn(
            'motion-safe:transition-[opacity,transform] motion-safe:duration-500',
            granted.includes(capability) ? 'text-primary-soft scale-100 opacity-100' : 'text-muted-foreground scale-90 line-through opacity-35',
          )}>
          {capability}
        </span>
      ))}
    </span>
  );
};
