import { FC } from 'react';
import { ErrorComponentProps, Link } from '@tanstack/react-router';
import { ArrowLeft, Lock } from 'lucide-react';

import { WorkflowNotFoundError } from '@/features/workflows/public';
import { CornerMarks } from '@/shared/components/public';
import { Button } from '@/shared/components/ui/button';

// Also where a member lands once they leave or are removed: the backend answers both the same way on purpose.
export const WorkflowNotFoundPage: FC<ErrorComponentProps> = ({ error }) => {
  if (!(error instanceof WorkflowNotFoundError)) throw error;

  return (
    <div className='flex h-dvh items-center justify-center p-9'>
      <section className='bg-grid-glow border-primary/25 relative flex w-full max-w-2xl flex-col items-center overflow-hidden rounded-xl border px-8 py-14 text-center'>
        <CornerMarks />
        <span className='relative flex size-24 items-center justify-center'>
          <span className='border-primary-soft/40 animate-spin-slow absolute inset-0 rounded-full border border-dashed' />
          <span className='border-primary/40 animate-spin-reverse absolute inset-3 rounded-full border [border-top-color:transparent]' />
          <span className='bg-primary/20 animate-breathe absolute inset-7 rounded-full blur-md' />
          <Lock className='text-primary-soft relative size-6 drop-shadow-[0_0_10px_var(--primary)]' />
        </span>
        <span className='text-primary-soft animate-in fade-in slide-in-from-bottom-2 fill-mode-both mt-7 font-mono text-[10px] tracking-widest uppercase duration-500'>
          404 · No access
        </span>
        <h1 className='animate-in fade-in slide-in-from-bottom-2 fill-mode-both mt-3 text-3xl font-semibold tracking-tight delay-100 duration-500'>
          Not found, or <span className='from-primary-soft bg-linear-to-r to-white bg-clip-text text-transparent'>not shared with you</span>
        </h1>
        <p className='text-muted-foreground animate-in fade-in slide-in-from-bottom-2 fill-mode-both mt-3 max-w-sm text-sm delay-200 duration-500'>
          It doesn’t exist, was deleted, or you’re not a member of it. If you were removed, ask its owner to add you again.
        </p>
        <Button asChild variant='outline' className='animate-in fade-in fill-mode-both mt-8 delay-300 duration-500'>
          <Link to='/workflows'>
            <ArrowLeft />
            Back to workflows
          </Link>
        </Button>
      </section>
    </div>
  );
};
