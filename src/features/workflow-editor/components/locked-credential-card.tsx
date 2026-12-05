import { FC, ReactNode } from 'react';
import { KeyRound, Lock } from 'lucide-react';

import { WorkflowCredentialRef } from '../types/workflow-editor.types';

import { Button } from '@/shared/components/ui/button';

interface LockedCredentialCardProps {
  credential: WorkflowCredentialRef;
  displayName: string;
  icon: ReactNode;
  onUseOwn?: () => void;
}

// Sealed like the node on the canvas. The binding can stay: other settings still save, only running needs your own account.
export const LockedCredentialCard: FC<LockedCredentialCardProps> = ({ credential, displayName, icon, onUseOwn }) => (
  <div className='border-primary-soft/30 bg-primary/5 animate-in fade-in slide-in-from-bottom-1 relative flex flex-col gap-2.5 overflow-hidden rounded-lg border p-3 duration-300'>
    <span
      aria-hidden
      className='pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,var(--color-primary-soft)_0_1px,transparent_1px_7px)] opacity-10'
    />
    <span
      aria-hidden
      className='animate-shimmer-y via-primary-soft/15 pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-transparent to-transparent'
    />
    <span className='flex items-center gap-1.5 text-sm font-medium'>
      {icon}
      {displayName} account
    </span>
    <span className='bg-background/70 flex items-center gap-2 rounded-md border px-2.5 py-2 text-sm'>
      <Lock className='text-primary-soft size-3.5 shrink-0' />
      <span className='truncate'>
        Uses {credential.ownerName}’s {credential.name}
      </span>
    </span>
    <p className='text-muted-foreground text-xs leading-snug'>
      Credentials are never shared, so only {credential.ownerName} can run this node with it.
      {onUseOwn && ' You can still change its other settings and save. To run or publish it yourself, switch to your own account.'}
    </p>
    {onUseOwn && (
      <Button variant='outline' size='sm' className='border-primary-soft/40 relative self-start' onClick={onUseOwn}>
        <KeyRound className='text-primary-soft' />
        Use your own account
      </Button>
    )}
  </div>
);
