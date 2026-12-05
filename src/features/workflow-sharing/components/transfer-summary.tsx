import { FC } from 'react';

import { useSharing } from '../hooks/use-sharing';
import { SharingUser } from '../types/workflow-sharing.types';

interface TransferSummaryProps {
  target: SharingUser;
}

export const TransferSummary: FC<TransferSummaryProps> = ({ target }) => {
  const { workflow, currentUserId } = useSharing();
  const { activatedBy } = workflow;
  const steps = [
    `${target.name} becomes the owner and gets a Slack DM.`,
    'You become an Editor: you can still edit, run and publish, but not share or transfer.',
    activatedBy
      ? `It keeps running as ${activatedBy.id === currentUserId ? 'you' : activatedBy.name}, with the same accounts.`
      : 'It isn’t published, so nothing runs until someone publishes it.',
    'Credentials don’t move. Every node keeps the account it uses.',
  ];

  return (
    <ol aria-label='What changes' className='bg-grid-glow border-primary/25 relative flex flex-col gap-2.5 overflow-hidden rounded-lg border p-4'>
      {steps.map((step, index) => (
        <li
          key={step}
          style={{ animationDelay: `${index * 90}ms` }}
          className='animate-in fade-in slide-in-from-bottom-1 fill-mode-both flex gap-3 text-xs leading-snug duration-500'>
          <span className='text-primary-soft font-mono text-[10px] tracking-widest'>{String(index + 1).padStart(2, '0')}</span>
          {step}
        </li>
      ))}
    </ol>
  );
};
