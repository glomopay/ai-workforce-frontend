import { FC } from 'react';
import { Eye } from 'lucide-react';

export const AssistantReadOnlyNote: FC = () => (
  <p className='text-muted-foreground flex items-center gap-2 border-t px-4 py-4 font-mono text-[10px] tracking-widest uppercase'>
    <Eye className='text-primary-soft size-3.5' />
    Read only · editors send messages
  </p>
);
