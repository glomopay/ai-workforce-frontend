import { FC } from 'react';

import { PublishedSignal } from './published-signal';
import { PUBLISHED_TOAST_DURATION } from '../constants/workflow-editor.constants';
import { WorkflowResponse } from '../types/workflow-editor.types';

import { CornerMarks } from '@/shared/components/public';

interface PublishedToastProps {
  workflow: WorkflowResponse;
  publishedAt: Date;
}

export const PublishedToast: FC<PublishedToastProps> = ({ workflow: { name, version }, publishedAt }) => (
  <div className='bg-popover/85 border-primary-soft/30 shadow-primary/40 relative flex w-(--width) items-center gap-3.5 overflow-hidden rounded-xl border px-5 py-4 shadow-[0_0_48px] backdrop-blur-xl'>
    <CornerMarks />
    <span className='animate-sweep via-primary-soft/20 pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent to-transparent' />
    <PublishedSignal />
    <div className='flex min-w-0 flex-col gap-1'>
      <span className='text-primary-soft font-mono text-[10px] tracking-widest uppercase'>Version {version.number} published</span>
      <span className='truncate text-sm font-semibold tracking-tight'>{name}</span>
      <span className='text-muted-foreground flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase'>
        <span className='bg-primary-soft size-1.5 animate-pulse rounded-full shadow-[0_0_8px_var(--primary-soft)]' />
        Live · {publishedAt.toLocaleTimeString()}
      </span>
    </div>
    <span
      className='from-primary to-primary-soft animate-drain absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r group-hover:[animation-play-state:paused]'
      style={{ animationDuration: `${PUBLISHED_TOAST_DURATION}ms` }}
    />
  </div>
);
