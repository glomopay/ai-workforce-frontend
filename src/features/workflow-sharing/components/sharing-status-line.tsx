import { FC } from 'react';

interface SharingStatusLineProps {
  announcement: string;
}

// The last change, in words. Polite live region, so screen readers hear role changes, removals and transfers.
export const SharingStatusLine: FC<SharingStatusLineProps> = ({ announcement }) => (
  <p role='status' className='text-muted-foreground flex min-w-0 flex-1 items-start gap-2 text-xs leading-snug'>
    <span className='bg-primary-soft mt-1 size-1.5 shrink-0 animate-pulse rounded-full shadow-[0_0_8px_var(--primary-soft)]' />
    <span key={announcement} className='animate-in fade-in slide-in-from-left-1 duration-500'>
      {announcement || 'Live · changes made by others show up here too'}
    </span>
  </p>
);
