import { useSuspenseQuery } from '@tanstack/react-query';

import { userSearchQueryOptions } from '../apis/workflow-sharing.queries';
import { USER_SEARCH_MIN_LENGTH } from '../constants/workflow-sharing.constants';

// Below the backend's minimum the list is seeded empty, so nothing is fetched and nothing suspends.
export const useUserSearch = (query: string) =>
  useSuspenseQuery({
    ...userSearchQueryOptions(query),
    ...(query.length < USER_SEARCH_MIN_LENGTH && { initialData: [], staleTime: Infinity }),
  }).data;
