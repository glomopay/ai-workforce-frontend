import { FC, useDeferredValue, ViewTransition } from 'react';

import { MemberRow } from './member-row';
import { WorkflowMember } from '../types/workflow-sharing.types';

interface MemberListProps {
  members: WorkflowMember[];
  highlight: { userId: string; key: number } | null;
}

// The list renders a deferred copy, so each change commits in a transition and React animates it as a view
// transition: rows slide to their new place, removed rows fade out, and the owner's crown travels.
export const MemberList: FC<MemberListProps> = ({ members, highlight }) => {
  const shownMembers = useDeferredValue(members);

  return (
    <section aria-label='People with access' className='flex flex-col gap-1'>
      <span className='text-muted-foreground px-3 font-mono text-[10px] tracking-widest uppercase'>
        {shownMembers.length} {shownMembers.length === 1 ? 'person has' : 'people have'} access
      </span>
      <ul className='flex flex-col'>
        {shownMembers.map((member) => (
          <ViewTransition key={member.user.id} name={`member-${member.user.id}`} default='member'>
            <MemberRow member={member} highlightKey={highlight?.userId === member.user.id ? highlight.key : null} />
          </ViewTransition>
        ))}
      </ul>
    </section>
  );
};
