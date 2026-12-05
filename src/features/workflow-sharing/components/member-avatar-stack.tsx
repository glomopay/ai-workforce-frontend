import { FC } from 'react';

import { MemberAvatar } from './member-avatar';
import { AVATAR_STACK_SIZE } from '../constants/workflow-sharing.constants';
import { WorkflowMember } from '../types/workflow-sharing.types';

interface MemberAvatarStackProps {
  members: WorkflowMember[];
}

export const MemberAvatarStack: FC<MemberAvatarStackProps> = ({ members }) => (
  <span aria-hidden className='flex -space-x-1.5'>
    {members.slice(0, AVATAR_STACK_SIZE).map(({ user }) => (
      <MemberAvatar key={user.id} user={user} className='ring-background animate-in fade-in zoom-in-50 size-5 ring-2 duration-500' />
    ))}
    {members.length > AVATAR_STACK_SIZE && (
      <span className='bg-secondary ring-background text-muted-foreground relative flex size-5 items-center justify-center rounded-full font-mono text-[9px] ring-2'>
        +{members.length - AVATAR_STACK_SIZE}
      </span>
    )}
  </span>
);
