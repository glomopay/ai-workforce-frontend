import { FC } from 'react';
import { Check, Plus } from 'lucide-react';

import { MemberAvatar } from './member-avatar';
import { SharingUser, WorkflowMember } from '../types/workflow-sharing.types';

import { WORKFLOW_ROLE_LABELS } from '@/features/workflows/public';
import { PulseSpinner } from '@/shared/components/public';
import { cn } from '@/shared/utils/cn';

const DRIFT_STEP_MS = 45;

interface PersonResultProps {
  id: string;
  user: SharingUser;
  index: number;
  member: WorkflowMember | undefined;
  isActive: boolean;
  isAdding: boolean;
  onPick: () => void;
  onHover: () => void;
}

// An option of the search combobox: the input keeps focus and moves the active option, so it has no tab stop.
export const PersonResult: FC<PersonResultProps> = ({ id, user, index, member, isActive, isAdding, onPick, onHover }) => (
  <li
    id={id}
    role='option'
    aria-selected={isActive}
    onClick={onPick}
    onMouseMove={onHover}
    style={{ animationDelay: `${index * DRIFT_STEP_MS}ms` }}
    className={cn(
      'animate-in fade-in slide-in-from-left-3 zoom-in-95 fill-mode-both relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 duration-500',
      isActive && 'bg-primary/15 ring-primary-soft/30 ring-1 ring-inset',
    )}>
    <MemberAvatar user={user} className='size-7' />
    <span className='flex min-w-0 flex-1 flex-col'>
      <span className='truncate text-sm'>{user.name}</span>
      <span className='text-muted-foreground truncate text-xs'>{user.email}</span>
    </span>
    {member ? (
      <span className='text-muted-foreground flex items-center gap-1 font-mono text-[10px] tracking-widest uppercase'>
        <Check className='text-primary-soft size-3' />
        {WORKFLOW_ROLE_LABELS[member.role]}
      </span>
    ) : isAdding ? (
      <PulseSpinner />
    ) : (
      <span
        className={cn(
          'text-primary-soft flex items-center gap-1 font-mono text-[10px] tracking-widest uppercase transition-opacity',
          isActive ? 'opacity-100' : 'opacity-0',
        )}>
        <Plus className='size-3' />
        Add ↵
      </span>
    )}
  </li>
);
