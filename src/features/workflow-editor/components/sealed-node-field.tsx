import { FC } from 'react';
import { Lock } from 'lucide-react';

import { WorkflowCredentialRef } from '../types/workflow-editor.types';

interface SealedNodeFieldProps {
  credential: WorkflowCredentialRef;
}

// A glass force field over a node bound to someone else's account: it can be edited, but only its owner can run it.
export const SealedNodeField: FC<SealedNodeFieldProps> = ({ credential: { ownerName, name } }) => (
  <>
    <span
      aria-hidden
      className='border-primary-soft/40 bg-primary/5 animate-seal pointer-events-none absolute -inset-2 overflow-hidden rounded-[inherit] border backdrop-blur-[1.5px]'>
      <span className='absolute inset-0 bg-[repeating-linear-gradient(135deg,var(--color-primary-soft)_0_1px,transparent_1px_7px)] opacity-20' />
      <span className='animate-shimmer-y via-primary-soft/25 absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-transparent to-transparent' />
    </span>
    <span
      title={`Uses ${ownerName}’s ${name}`}
      className='border-primary-soft/50 bg-background text-primary-soft absolute -top-2.5 left-1/2 flex max-w-36 -translate-x-1/2 items-center gap-1 rounded-full border px-1.5 py-0.5 font-mono text-[9px] tracking-widest whitespace-nowrap uppercase shadow-[0_0_10px_var(--primary)]'>
      <Lock className='size-2.5 shrink-0' />
      <span className='truncate'>{ownerName}</span>
      <span className='sr-only'>
        : uses {ownerName}’s {name}
      </span>
    </span>
  </>
);
