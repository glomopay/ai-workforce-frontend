import { useSuspenseQuery } from '@tanstack/react-query';

import { membersQueryOptions } from '../apis/workflow-sharing.queries';

export const useMembers = (workflowId: string) => useSuspenseQuery(membersQueryOptions(workflowId)).data;
