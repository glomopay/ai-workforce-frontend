import { FC } from 'react';
import { Eye } from 'lucide-react';

interface ViewOnlyBadgeProps {
  ownerName: string;
}

export const ViewOnlyBadge: FC<ViewOnlyBadgeProps> = ({ ownerName }) => (
  <span
    title={`Ask ${ownerName} for edit access`}
    className='border-primary-soft/25 bg-primary/10 text-primary-soft animate-in fade-in zoom-in-95 flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase duration-500'>
    <Eye className='size-3' />
    View only
  </span>
);
