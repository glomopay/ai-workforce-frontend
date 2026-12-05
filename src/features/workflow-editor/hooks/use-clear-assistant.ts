import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useAssistantChat } from './use-assistant-chat';
import { useRefreshOnPermissionDenied } from './use-refresh-on-permission-denied';
import { clearAssistantMessages } from '../apis/workflow-editor.api';
import { assistantMessagesQueryOptions } from '../apis/workflow-editor.queries';

import { WorkflowPermissionDeniedError } from '@/features/workflows/public';

export const useClearAssistant = (workflowId: string) => {
  const queryClient = useQueryClient();
  const { setMessages } = useAssistantChat();
  const refreshOnPermissionDenied = useRefreshOnPermissionDenied(workflowId);

  return useMutation({
    mutationFn: () => clearAssistantMessages(workflowId),
    onSuccess: () => {
      setMessages([]);
      queryClient.setQueryData(assistantMessagesQueryOptions(workflowId).queryKey, []);
    },
    onError: refreshOnPermissionDenied,
    throwOnError: (error) => !(error instanceof WorkflowPermissionDeniedError),
  });
};
