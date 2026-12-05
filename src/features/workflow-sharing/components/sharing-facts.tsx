import { FC } from 'react';
import { History, KeyRound, UserRound } from 'lucide-react';

interface SharingFactsProps {
  ownerName: string;
}

// Keyed by position: the first fact names the owner, and a transfer must update it in place rather than replay its entrance.
export const SharingFacts: FC<SharingFactsProps> = ({ ownerName }) => {
  const facts = [
    { icon: History, text: `Members see run history and run outputs, including runs made with ${ownerName}’s accounts.` },
    { icon: KeyRound, text: 'Credentials themselves are never shared.' },
    { icon: UserRound, text: 'No one can run with someone else’s account. Each person connects their own.' },
  ];

  return (
    <ul className='flex flex-col gap-2 rounded-lg border border-dashed px-3.5 py-3'>
      {facts.map(({ icon: Icon, text }, index) => (
        <li
          key={index}
          style={{ animationDelay: `${300 + index * 90}ms` }}
          className='text-muted-foreground animate-in fade-in slide-in-from-bottom-1 fill-mode-both flex items-start gap-2.5 text-xs leading-snug duration-500'>
          <Icon className='text-primary-soft mt-px size-3.5 shrink-0' />
          {text}
        </li>
      ))}
    </ul>
  );
};
