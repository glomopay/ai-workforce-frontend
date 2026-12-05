import { useEffect, useEffectEvent } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';

import { useRefreshWorkflowAccess } from './use-refresh-workflow-access';
import { useWorkflow } from './use-workflow';

import { useCurrentUser } from '@/features/auth/public';
import { membersQueryOptions } from '@/features/workflow-sharing/public';
import { WorkflowNotFoundError } from '@/features/workflows/public';

// The member list is polled. When it shows the caller's role or the owner moved (someone else changed it), access is
// reloaded; when the caller was removed, the poll answers 404 and the route shows the no-access state.
export const useWorkflowAccessSync = (workflowId: string) => {
  const workflow = useWorkflow(workflowId);
  const { data: members, error } = useSuspenseQuery(membersQueryOptions(workflowId));
  const currentUser = useCurrentUser();
  const { mutate: refreshAccess } = useRefreshWorkflowAccess(workflowId);
  if (error instanceof WorkflowNotFoundError) throw error;

  const myRole = members.find(({ user }) => user.id === currentUser.id)?.role;
  const ownerId = members[0].user.id;
  const isStale = myRole !== workflow.role || ownerId !== workflow.owner.id;
  const refresh = useEffectEvent(() => refreshAccess());

  useEffect(() => {
    if (isStale) refresh();
  }, [isStale, myRole, ownerId]);
};
