import { FC } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/avatar';
import { cn } from '@/shared/utils/cn';

interface MemberAvatarProps {
  user: { name: string; avatarUrl: string | null };
  className?: string;
}

// Decorative: the name always sits next to it or in the control's label.
export const MemberAvatar: FC<MemberAvatarProps> = ({ user, className }) => (
  <Avatar className={cn('border', className)}>
    <AvatarImage src={user.avatarUrl ?? undefined} alt='' />
    <AvatarFallback className='text-xs'>{user.name[0]}</AvatarFallback>
  </Avatar>
);
