import { FC } from 'react';

// A live signal flares and collapses while a shockwave rolls out: the workflow just stopped running.
export const PowerDownBurst: FC = () => (
  <span aria-hidden className='pointer-events-none absolute inset-0'>
    <span className='border-primary-soft animate-shockwave absolute inset-0 rounded-full border' />
    <span className='border-primary-soft/60 animate-shockwave absolute inset-0 rounded-full border [animation-delay:180ms]' />
    <span className='bg-primary-soft animate-power-down absolute inset-0 rounded-full shadow-[0_0_12px_var(--primary-soft)]' />
  </span>
);
