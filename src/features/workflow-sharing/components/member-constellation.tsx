import { FC } from 'react';
import { Crown } from 'lucide-react';

import { MemberAvatar } from './member-avatar';
import { CONSTELLATION_MAX_ORBITERS, CONSTELLATION_ORBIT_RADIUS } from '../constants/workflow-sharing.constants';
import { WorkflowMember } from '../types/workflow-sharing.types';

import { cn } from '@/shared/utils/cn';

// Where each avatar sits relative to the core. Members drift between slots as people join, leave or swap places.
const slotTransform = (index: number, count: number) => {
  const angle = (index / count) * 360 - 90;
  return `rotate(${angle}deg) translateX(${CONSTELLATION_ORBIT_RADIUS}px) rotate(${-angle}deg)`;
};

interface MemberConstellationProps {
  members: WorkflowMember[];
}

// Every avatar is keyed by person and placed by transform alone, so after a transfer the new owner glides into the
// core while the old one settles onto the orbit. The orbit turns slowly; avatars counter-turn to stay upright.
export const MemberConstellation: FC<MemberConstellationProps> = ({ members }) => {
  const orbiters = members.filter(({ role }) => role !== 'OWNER').slice(0, CONSTELLATION_MAX_ORBITERS);

  return (
    <div aria-hidden className='relative size-40 shrink-0'>
      <span className='border-primary-soft/15 absolute inset-[28px] rounded-full border border-dashed' />
      <span className='bg-primary/20 animate-breathe absolute inset-[52px] rounded-full blur-xl' />
      <div className='animate-orbit absolute inset-0'>
        {members.map((member) => {
          const isOwner = member.role === 'OWNER';
          const orbitIndex = orbiters.indexOf(member);
          if (!isOwner && orbitIndex === -1) return null;

          return (
            <span
              key={member.user.id}
              style={{ transform: isOwner ? 'scale(1.35)' : slotTransform(orbitIndex, orbiters.length) }}
              className='animate-in fade-in zoom-in-50 absolute top-1/2 left-1/2 -mt-3.5 -ml-3.5 duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:transition-transform motion-safe:duration-1000'>
              <span className='animate-orbit-reverse relative block'>
                <MemberAvatar user={member.user} className={cn('size-7', isOwner && 'border-primary-soft/60 shadow-primary shadow-[0_0_18px]')} />
                {isOwner && (
                  <Crown className='text-primary-soft absolute -top-2.5 left-1/2 size-3 -translate-x-1/2 drop-shadow-[0_0_6px_var(--primary-soft)]' />
                )}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
