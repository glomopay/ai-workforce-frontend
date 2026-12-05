import { FC } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';

import { DeactivatedToast } from './deactivated-toast';
import { LeftWorkflowToast } from './left-workflow-toast';
import { workflowQueryOptions } from '../apis/workflow-editor.queries';
import { DEACTIVATED_TOAST_DURATION } from '../constants/workflow-editor.constants';
import { useRefreshWorkflowAccess } from '../hooks/use-refresh-workflow-access';
import { useWorkflow } from '../hooks/use-workflow';

import { MemberChange, membersQueryOptions, ShareDialog } from '@/features/workflow-sharing/public';
import { workflowsQueryOptions } from '@/features/workflows/public';

interface WorkflowShareButtonProps {
  workflowId: string;
}

// After any member change the caller's role, permissions, owner and activator may have moved, so access is reloaded.
export const WorkflowShareButton: FC<WorkflowShareButtonProps> = ({ workflowId }) => {
  const workflow = useWorkflow(workflowId);
  const { mutate: refreshAccess } = useRefreshWorkflowAccess(workflowId);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const onAccessChange = ({ workflowDeactivated }: MemberChange) => {
    if (workflowDeactivated)
      toast.custom(() => <DeactivatedToast workflowName={workflow.name} activatedBy={workflow.activatedBy} />, {
        duration: DEACTIVATED_TOAST_DURATION,
      });
    refreshAccess();
  };

  // The workflow answers 404 from now on, so its cache goes once the editor has unmounted.
  const onLeft = async ({ workflowDeactivated }: MemberChange) => {
    await navigate({ to: '/workflows', ignoreBlocker: true });
    queryClient.removeQueries({ queryKey: workflowQueryOptions(workflowId).queryKey });
    queryClient.removeQueries({ queryKey: membersQueryOptions(workflowId).queryKey });
    void queryClient.invalidateQueries({ queryKey: workflowsQueryOptions.queryKey });
    toast.custom(() => <LeftWorkflowToast workflowName={workflow.name} ownerName={workflow.owner.name} wasSwitchedOff={workflowDeactivated} />);
  };

  return <ShareDialog workflow={workflow} onAccessChange={onAccessChange} onLeft={onLeft} />;
};
