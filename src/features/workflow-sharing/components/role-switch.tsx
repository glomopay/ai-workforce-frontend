import { FC } from 'react';
import { RadioGroup } from 'radix-ui';

import { MEMBER_ROLES } from '../constants/workflow-sharing.constants';
import { MemberRole } from '../types/workflow-sharing.types';

import { WORKFLOW_ROLE_LABELS } from '@/features/workflows/public';
import { cn } from '@/shared/utils/cn';

interface RoleSwitchProps {
  value: MemberRole;
  label: string;
  isPending?: boolean;
  onChange: (role: MemberRole) => void;
}

// A pill slides between the roles, so a change reads as the chip itself morphing. Arrow keys move between roles.
export const RoleSwitch: FC<RoleSwitchProps> = ({ value, label, isPending, onChange }) => (
  <RadioGroup.Root
    value={value}
    aria-label={label}
    disabled={isPending}
    aria-busy={isPending}
    orientation='horizontal'
    onValueChange={(role) => onChange(role as MemberRole)}
    className='bg-background/60 relative grid shrink-0 grid-cols-2 rounded-full border p-0.5'>
    <span
      aria-hidden
      className={cn(
        'bg-primary/30 border-primary-soft/40 shadow-primary/40 absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full border shadow-[0_0_14px] ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:transition-transform motion-safe:duration-500',
        value === 'VIEWER' && 'translate-x-full',
        isPending && 'border-beam',
      )}
    />
    {MEMBER_ROLES.map((role) => (
      <RadioGroup.Item
        key={role}
        value={role}
        className='text-muted-foreground data-[state=checked]:text-foreground focus-visible:ring-ring/60 relative rounded-full px-3 py-1 font-mono text-[10px] tracking-widest uppercase transition-colors outline-none focus-visible:ring-2 disabled:cursor-progress'>
        {WORKFLOW_ROLE_LABELS[role]}
      </RadioGroup.Item>
    ))}
  </RadioGroup.Root>
);
