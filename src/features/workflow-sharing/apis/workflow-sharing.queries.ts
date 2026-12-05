import { queryOptions } from '@tanstack/react-query';

import { fetchMembers, searchUsers } from './workflow-sharing.api';
import { MEMBERS_POLL_INTERVAL, WORKFLOW_SHARING_QUERY_KEYS } from '../constants/workflow-sharing.constants';

import { WorkflowNotFoundError } from '@/features/workflows/public';

export const membersQueryOptions = (workflowId: string) =>
  queryOptions({
    queryKey: WORKFLOW_SHARING_QUERY_KEYS.MEMBERS(workflowId),
    queryFn: () => fetchMembers(workflowId),
    refetchInterval: MEMBERS_POLL_INTERVAL,
    retry: (failureCount, error) => !(error instanceof WorkflowNotFoundError) && failureCount < 3,
  });

// People only change when someone signs in for the first time, so a search is reused for a minute.
export const userSearchQueryOptions = (query: string) =>
  queryOptions({
    queryKey: WORKFLOW_SHARING_QUERY_KEYS.USER_SEARCH(query),
    queryFn: () => searchUsers(query),
    staleTime: 60_000,
  });
