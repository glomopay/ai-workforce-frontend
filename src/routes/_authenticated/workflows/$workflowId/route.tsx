import { createFileRoute } from '@tanstack/react-router';

import {
  assistantMessagesQueryOptions,
  WorkflowAccessLayout,
  WorkflowNotFoundPage,
  workflowNodeTypesQueryOptions,
  workflowQueryOptions,
} from '@/features/workflow-editor/public';
import { credentialsQueryOptions, credentialTypesQueryOptions } from '@/features/workflow-credentials/public';
import { membersQueryOptions } from '@/features/workflow-sharing/public';
import { LoadingState } from '@/shared/components/public';

export const Route = createFileRoute('/_authenticated/workflows/$workflowId')({
  loader: ({ context, params }) =>
    Promise.all([
      context.queryClient.ensureQueryData(workflowQueryOptions(params.workflowId)),
      context.queryClient.ensureQueryData(workflowNodeTypesQueryOptions),
      context.queryClient.ensureQueryData(assistantMessagesQueryOptions(params.workflowId)),
      context.queryClient.ensureQueryData(credentialTypesQueryOptions),
      context.queryClient.ensureQueryData(credentialsQueryOptions),
      context.queryClient.ensureQueryData(membersQueryOptions(params.workflowId)),
    ]),
  pendingComponent: () => <LoadingState label='Loading workflow' />,
  errorComponent: WorkflowNotFoundPage,
  component: WorkflowAccessLayout,
});
