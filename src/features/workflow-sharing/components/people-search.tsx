import { FC, KeyboardEvent, useDeferredValue, useId, useState } from 'react';
import { Search } from 'lucide-react';

import { PersonResult } from './person-result';
import { RoleSwitch } from './role-switch';
import { DEFAULT_MEMBER_ROLE, USER_SEARCH_DEBOUNCE, USER_SEARCH_MAX_LENGTH, USER_SEARCH_MIN_LENGTH } from '../constants/workflow-sharing.constants';
import { WorkflowMemberError } from '../errors/workflow-member.error';
import { useAddMember } from '../hooks/use-add-member';
import { useDebouncedValue } from '../hooks/use-debounced-value';
import { useSharing } from '../hooks/use-sharing';
import { useUserSearch } from '../hooks/use-user-search';
import { MemberRole, SharingUser, WorkflowMember } from '../types/workflow-sharing.types';
import { isEmail } from '../utils/is-email';
import { memberErrorMessage } from '../utils/member-error-message';

import { WORKFLOW_ROLE_LABELS } from '@/features/workflows/public';

interface PeopleSearchProps {
  members: WorkflowMember[];
}

// A command-palette combobox: typing searches people (debounced, at least two characters), arrows move through
// them, Enter adds the active one with the picked role. The search is deferred, so results update in place.
export const PeopleSearch: FC<PeopleSearchProps> = ({ members }) => {
  const listId = useId();
  const [query, setQuery] = useState('');
  const [role, setRole] = useState<MemberRole>(DEFAULT_MEMBER_ROLE);
  const [activeIndex, setActiveIndex] = useState(0);
  const trimmed = query.trim();
  const searchQuery = useDeferredValue(useDebouncedValue(trimmed, USER_SEARCH_DEBOUNCE));
  const results = useUserSearch(searchQuery);
  const { announce, onAccessChange, highlight } = useSharing();
  const { mutate: add, isPending, error, reset, variables } = useAddMember();
  const isSearchable = searchQuery.length >= USER_SEARCH_MIN_LENGTH;
  const isSearching = trimmed.length >= USER_SEARCH_MIN_LENGTH && trimmed !== searchQuery;
  const active = results.length ? results[Math.min(activeIndex, results.length - 1)] : undefined;
  const findMember = (user: SharingUser) => members.find((member) => member.user.id === user.id);

  const pick = (user: SharingUser) => {
    const member = findMember(user);
    if (member) {
      highlight(user.id);
      announce(`${user.name} already has access as ${WORKFLOW_ROLE_LABELS[member.role].toLowerCase()}.`);
      return;
    }
    add(
      { email: user.email, role },
      {
        onSuccess: (added) => {
          setQuery('');
          highlight(added.user.id);
          announce(`${added.user.name} joined as ${WORKFLOW_ROLE_LABELS[added.role].toLowerCase()}. They’ll get a Slack DM with a link.`);
          onAccessChange({ workflowDeactivated: false });
        },
        onError: (addError) => {
          if (addError instanceof WorkflowMemberError && addError.code === 'WORKFLOW_MEMBER_ALREADY_EXISTS') highlight(user.id);
        },
      },
    );
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((index) => (Math.min(index, results.length - 1) + step + results.length) % results.length);
    }
    if (event.key === 'Enter' && active && !isPending) {
      event.preventDefault();
      pick(active);
    }
  };

  return (
    <section aria-label='Add people' className='flex flex-col gap-2'>
      <div className='bg-background/60 focus-within:border-primary-soft/50 focus-within:shadow-primary/30 relative flex items-center gap-2 rounded-xl border py-1.5 pr-1.5 pl-3 transition-shadow focus-within:shadow-[0_0_24px]'>
        <Search className='text-primary-soft size-4 shrink-0' />
        <input
          role='combobox'
          aria-label='Add people by name or email'
          aria-expanded={isSearchable && results.length > 0}
          aria-controls={listId}
          aria-autocomplete='list'
          aria-activedescendant={active && isSearchable ? `${listId}-${active.id}` : undefined}
          value={query}
          maxLength={USER_SEARCH_MAX_LENGTH}
          autoComplete='off'
          spellCheck={false}
          placeholder='Add people by name or email'
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            reset();
          }}
          onKeyDown={onKeyDown}
          className='placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent py-1 text-sm outline-none'
        />
        <RoleSwitch value={role} label='Role for people you add' onChange={setRole} />
        {isSearching && (
          <span className='pointer-events-none absolute inset-x-3 -bottom-px h-px overflow-hidden'>
            <span className='animate-indeterminate via-primary-soft block h-full w-1/4 bg-linear-to-r from-transparent to-transparent' />
          </span>
        )}
      </div>
      {error && (
        <p role='alert' className='text-destructive px-1 text-xs leading-snug'>
          {memberErrorMessage(error)}
        </p>
      )}
      {isSearchable && results.length > 0 && (
        <ul id={listId} role='listbox' aria-label='People' className='flex max-h-56 flex-col overflow-y-auto'>
          {results.map((user, index) => (
            <PersonResult
              key={user.id}
              id={`${listId}-${user.id}`}
              user={user}
              index={index}
              member={findMember(user)}
              isActive={user.id === active?.id}
              isAdding={isPending && variables?.email === user.email}
              onPick={() => pick(user)}
              onHover={() => setActiveIndex(index)}
            />
          ))}
        </ul>
      )}
      {isSearchable && !results.length && !isSearching && (
        <p className='text-muted-foreground px-1 text-xs leading-snug'>
          {isEmail(searchQuery)
            ? `No one with ${searchQuery} has signed in yet. They need to sign in once before you can add them.`
            : `No one matches “${searchQuery}”. People show up here after they sign in once.`}
        </p>
      )}
    </section>
  );
};
