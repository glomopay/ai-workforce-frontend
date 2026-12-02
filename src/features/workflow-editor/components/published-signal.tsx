import { FC } from 'react';
import { Radio } from 'lucide-react';

export const PublishedSignal: FC = () => (
  <span className='relative flex size-9 shrink-0 items-center justify-center'>
    <span className='border-primary-soft animate-ring-burst absolute inset-0 rounded-full border' />
    <span className='border-primary-soft/60 animate-ring-burst absolute inset-0 rounded-full border delay-300' />
    <span className='bg-primary/20 border-primary-soft/50 shadow-primary/60 absolute inset-0 rounded-full border shadow-[0_0_18px]' />
    <Radio className='text-primary-soft relative size-4 drop-shadow-[0_0_6px_var(--primary-soft)]' />
  </span>
);
