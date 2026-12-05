import { FC, useState } from 'react';

import { PowerDownBurst } from './power-down-burst';
import { useWorkflow } from '../hooks/use-workflow';

import { useCurrentUser } from '@/features/auth/public';
import { cn } from '@/shared/utils/cn';

interface PublishStatusProps {
  workflowId: string;
}

// Unattended runs use the credentials of whoever published, so a live workflow says who it runs as. When it stops,
// for any reason, the live dot collapses with a shockwave instead of quietly turning grey.
export const PublishStatus: FC<PublishStatusProps> = ({ workflowId }) => {
  const { activeVersionId, activatedBy, version } = useWorkflow(workflowId);
  const currentUser = useCurrentUser();
  const [wasActive, setWasActive] = useState(activeVersionId !== null);
  const [powerDowns, setPowerDowns] = useState(0);
  const runningAs = activatedBy && (activatedBy.id === currentUser.id ? 'you' : activatedBy.name);
  if (wasActive !== (activeVersionId !== null)) {
    setWasActive(activeVersionId !== null);
    if (activeVersionId === null) setPowerDowns(powerDowns + 1);
  }

  return (
    <span className='text-muted-foreground animate-in fade-in slide-in-from-top-1 flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-widest whitespace-nowrap uppercase duration-500'>
      <span className='relative flex size-1.5 shrink-0'>
        {activeVersionId && <span className='bg-primary-soft absolute inset-0 animate-ping rounded-full opacity-60' />}
        {!activeVersionId && powerDowns > 0 && <PowerDownBurst key={powerDowns} />}
        <span
          className={cn(
            'relative size-1.5 rounded-full',
            activeVersionId ? 'bg-primary-soft shadow-[0_0_8px_var(--primary-soft)]' : 'bg-muted-foreground/60',
          )}
        />
      </span>
      {activeVersionId === null ? (
        <span key={powerDowns} className={cn(powerDowns > 0 && 'text-foreground animate-in fade-in duration-1000')}>
          {powerDowns > 0 ? 'Switched off' : 'Not published'}
        </span>
      ) : (
        <span className='truncate' title={runningAs ? `Published, running as ${runningAs}` : undefined}>
          <span className='text-foreground'>{runningAs ? `Running as ${runningAs}` : 'Published'}</span>
          {activeVersionId !== version.id && ' · unpublished changes'}
        </span>
      )}
    </span>
  );
};
