import { FC, ViewTransition } from 'react';
import { Crown } from 'lucide-react';

// One crown exists at a time, so after a transfer it travels from the old owner's row to the new one's.
export const OwnerCrown: FC = () => (
  <ViewTransition name='owner-crown' share='owner-crown'>
    <span className='bg-background border-primary-soft/60 text-primary-soft shadow-primary absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full border shadow-[0_0_10px]'>
      <Crown className='size-2.5' />
    </span>
  </ViewTransition>
);
