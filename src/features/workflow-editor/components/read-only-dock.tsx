import { FC } from 'react';
import { Eye, History, MousePointerClick } from 'lucide-react';

import { useWorkflow } from '../hooks/use-workflow';

import { CornerMarks } from '@/shared/components/public';

interface ReadOnlyDockProps {
  workflowId: string;
}

const STEPS = [
  { icon: MousePointerClick, text: 'Select a node to see how it’s set up.' },
  { icon: History, text: 'Open Runs to replay any run and read each node’s output.' },
];

// Takes the palette's place for people who can't edit, saying what they can do instead.
export const ReadOnlyDock: FC<ReadOnlyDockProps> = ({ workflowId }) => {
  const { owner } = useWorkflow(workflowId);

  return (
    <aside className='bg-sidebar animate-in fade-in slide-in-from-right-2 fill-mode-both flex w-72 shrink-0 flex-col gap-5 border-l p-4 duration-500'>
      <div className='bg-grid-glow border-primary/25 relative flex flex-col items-center gap-3 overflow-hidden rounded-xl border px-4 py-7 text-center'>
        <CornerMarks />
        <span className='relative flex size-14 items-center justify-center'>
          <span className='border-primary-soft/40 animate-spin-slow absolute inset-0 rounded-full border border-dashed' />
          <span className='bg-primary/25 animate-breathe absolute inset-3 rounded-full blur-md' />
          <Eye className='text-primary-soft relative size-5 drop-shadow-[0_0_10px_var(--primary)]' />
        </span>
        <span className='text-primary-soft font-mono text-[10px] tracking-widest uppercase'>View only</span>
        <p className='text-muted-foreground text-xs leading-relaxed'>
          You can follow this workflow but not change it. Ask {owner.name} for edit access.
        </p>
      </div>
      <ol className='flex flex-col gap-3'>
        {STEPS.map(({ icon: Icon, text }, index) => (
          <li
            key={text}
            style={{ animationDelay: `${200 + index * 100}ms` }}
            className='animate-in fade-in slide-in-from-bottom-1 fill-mode-both flex items-start gap-3 text-xs leading-snug duration-500'>
            <span className='text-primary-soft font-mono text-[10px] tracking-widest'>{String(index + 1).padStart(2, '0')}</span>
            <Icon className='text-primary-soft mt-px size-3.5 shrink-0' />
            {text}
          </li>
        ))}
      </ol>
    </aside>
  );
};
