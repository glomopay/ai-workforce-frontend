import { FC, useEffect, useRef } from 'react';

import { CapabilityTags } from './capability-tags';
import { LeaveWorkflowDialog } from './leave-workflow-dialog';
import { MemberAvatar } from './member-avatar';
import { MemberRoleControl } from './member-role-control';
import { OwnerCrown } from './owner-crown';
import { RemoveMemberButton } from './remove-member-button';
import { RoleChip } from './role-chip';
import { useSharing } from '../hooks/use-sharing';
import { WorkflowMember } from '../types/workflow-sharing.types';

import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';

const PREFERS_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface MemberRowProps {
  member: WorkflowMember;
  highlightKey: number | null;
}

export const MemberRow: FC<MemberRowProps> = ({ member, highlightKey }) => {
  const { workflow, currentUserId } = useSharing();
  const ref = useRef<HTMLLIElement>(null);
  const { user, role } = member;
  const isMe = user.id === currentUserId;
  const isOwner = role === 'OWNER';
  const canShare = workflow.permissions.includes(WORKFLOW_PERMISSIONS.SHARE);

  useEffect(() => {
    if (highlightKey !== null) ref.current?.scrollIntoView({ block: 'nearest', behavior: PREFERS_REDUCED_MOTION ? 'auto' : 'smooth' });
  }, [highlightKey]);

  return (
    <li ref={ref} className='relative flex items-center gap-3 rounded-lg px-3 py-2.5'>
      {highlightKey !== null && (
        <span
          key={highlightKey}
          aria-hidden
          className='animate-flash border-primary-soft/60 bg-primary/10 shadow-primary/40 pointer-events-none absolute inset-0 rounded-[inherit] border shadow-[0_0_24px]'
        />
      )}
      <span className='relative shrink-0'>
        <MemberAvatar user={user} className='size-9' />
        {isOwner && <OwnerCrown />}
      </span>
      <div className='flex min-w-0 flex-1 flex-col gap-0.5'>
        <span className='truncate text-sm font-medium'>
          {user.name}
          {isMe && <span className='text-muted-foreground font-normal'> · you</span>}
        </span>
        <span className='text-muted-foreground truncate text-xs'>{user.email}</span>
        <CapabilityTags role={role} />
      </div>
      {isOwner ? (
        <div className='flex flex-col items-end gap-1'>
          <RoleChip role={role} />
          {isMe && <span className='text-muted-foreground font-mono text-[10px] tracking-widest uppercase'>Transfer ownership to leave</span>}
        </div>
      ) : isMe ? (
        <div className='flex items-center gap-1'>
          <RoleChip role={role} />
          <LeaveWorkflowDialog />
        </div>
      ) : canShare ? (
        <div className='flex items-start gap-1'>
          <MemberRoleControl user={user} role={role} />
          <RemoveMemberButton user={user} />
        </div>
      ) : (
        <RoleChip role={role} />
      )}
    </li>
  );
};
