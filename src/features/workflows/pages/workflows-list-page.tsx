import { FC, useState } from 'react';

import { OwnershipFilter } from '../components/ownership-filter';
import { WorkflowsPageHeader } from '../components/workflows-page-header';
import { WorkflowsEmptyState } from '../components/workflows-empty-state';
import { WorkflowsList } from '../components/workflows-list';
import { WorkflowsListStatus } from '../components/workflows-list-status';
import { EMPTY_FILTER_MESSAGES } from '../constants/workflows.constants';
import { useWorkflows } from '../hooks/use-workflows';
import { WorkflowOwnershipFilter } from '../types/workflows.types';

import { useCurrentUser } from '@/features/auth/public';

export const WorkflowsListPage: FC = () => {
  const workflows = useWorkflows();
  const currentUser = useCurrentUser();
  const [filter, setFilter] = useState<WorkflowOwnershipFilter>('all');
  const mine = workflows.filter(({ owner }) => owner.id === currentUser.id);
  const shared = workflows.filter(({ owner }) => owner.id !== currentUser.id);
  const shown = { all: workflows, mine, shared }[filter];

  return (
    <div className='px-9 py-9'>
      <WorkflowsPageHeader />
      {workflows.length ? (
        <>
          <div className='mb-5 flex items-center justify-between gap-4'>
            <WorkflowsListStatus workflows={shown} />
            <OwnershipFilter value={filter} counts={{ all: workflows.length, mine: mine.length, shared: shared.length }} onChange={setFilter} />
          </div>
          {shown.length ? (
            <WorkflowsList key={filter} workflows={shown} currentUserId={currentUser.id} />
          ) : (
            <p className='text-muted-foreground animate-in fade-in rounded-lg border border-dashed px-5 py-8 text-center text-sm duration-500'>
              {EMPTY_FILTER_MESSAGES[filter]}
            </p>
          )}
        </>
      ) : (
        <WorkflowsEmptyState />
      )}
    </div>
  );
};
