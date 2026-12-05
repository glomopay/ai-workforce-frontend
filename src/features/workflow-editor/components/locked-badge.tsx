import { FC } from 'react';
import { Lock } from 'lucide-react';

interface LockedBadgeProps {
  count: number;
}

// Warns before the click: this action would use someone else's account on `count` nodes.
export const LockedBadge: FC<LockedBadgeProps> = ({ count }) => (
  <span className='bg-background border-destructive/60 text-destructive absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full border'>
    <Lock className='size-2.5' />
    <span className='sr-only'>
      , blocked: {count} {count === 1 ? 'node uses' : 'nodes use'} someone else’s account
    </span>
  </span>
);
