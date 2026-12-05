import { FC, useState } from 'react';
import { toast } from 'sonner';

import { AssistantToggleButton } from './assistant-toggle-button';
import { DeactivateWorkflowDialog } from './deactivate-workflow-dialog';
import { EditorTitle } from './editor-title';
import { IssuesErrorPanel } from './issues-error-panel';
import { ProgressScanLine } from './progress-scan-line';
import { PublishButton } from './publish-button';
import { PublishStatus } from './publish-status';
import { PublishedToast } from './published-toast';
import { RunButton } from './run-button';
import { SaveButton } from './save-button';
import { SavedToast } from './saved-toast';
import { SaveErrorPanel } from './save-error-panel';
import { SaveStatus } from './save-status';
import { UnsavedChangesDialog } from './unsaved-changes-dialog';
import { ViewOnlyBadge } from './view-only-badge';
import { WorkflowShareButton } from './workflow-share-button';
import { WorkflowViewTabs } from './workflow-view-tabs';
import { PUBLISHED_TOAST_DURATION, SAVED_TOAST_DURATION } from '../constants/workflow-editor.constants';
import { CredentialsNotUsableError } from '../errors/credentials-not-usable.error';
import { useFlyToNodes } from '../hooks/use-fly-to-nodes';
import { useHasUnsavedChanges } from '../hooks/use-has-unsaved-changes';
import { usePublishWorkflow } from '../hooks/use-publish-workflow';
import { useSaveShortcut } from '../hooks/use-save-shortcut';
import { useSaveWorkflow } from '../hooks/use-save-workflow';
import { useStartExecution } from '../hooks/use-start-execution';
import { useWorkflow } from '../hooks/use-workflow';
import { useWorkflowGraph } from '../hooks/use-workflow-graph';
import { useWorkflowNodeTypes } from '../hooks/use-workflow-node-types';
import { useWorkflowRun } from '../hooks/use-workflow-run';
import { WorkflowResponse } from '../types/workflow-editor.types';
import { isExecutionBusy } from '../utils/execution-status';
import { findLockedNodes } from '../utils/locked-credentials';
import { runsOnlyAutomatically } from '../utils/trigger-nodes';

import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';

const AUTOMATIC_ONLY_RUN_REASON = 'This workflow runs from its trigger. Publish it, or add a Manual Trigger to test it from the editor.';

interface EditorTopBarProps {
  workflowId: string;
}

// Controls follow `permissions`: a role without a permission doesn't see its control at all.
export const EditorTopBar: FC<EditorTopBarProps> = ({ workflowId }) => {
  const workflow = useWorkflow(workflowId);
  const graph = useWorkflowGraph();
  const nodeTypes = useWorkflowNodeTypes();
  const hasUnsavedChanges = useHasUnsavedChanges(workflowId, graph);
  const { mutate: save, isPending, error, reset } = useSaveWorkflow(workflowId);
  const { mutate: startRun, isPending: isStarting, error: runError, reset: resetRun } = useStartExecution(workflowId);
  const { mutate: publish, isPending: isPublishing, error: publishError, reset: resetPublish } = usePublishWorkflow(workflowId);
  const [preflight, setPreflight] = useState<{ title: string; error: CredentialsNotUsableError } | null>(null);
  const { execution, setIssues } = useWorkflowRun();
  const flyToNodes = useFlyToNodes();
  const canUpdate = workflow.permissions.includes(WORKFLOW_PERMISSIONS.UPDATE);
  const canExecute = workflow.permissions.includes(WORKFLOW_PERMISSIONS.EXECUTE);
  const canActivate = workflow.permissions.includes(WORKFLOW_PERMISSIONS.ACTIVATE);
  const lockedNodes = findLockedNodes(graph.nodes, workflow.credentials);
  const isRunning = isStarting || (execution !== undefined && isExecutionBusy(execution.status));
  const isAutomaticOnly = runsOnlyAutomatically(graph.nodes, nodeTypes);
  const canSave = canUpdate && hasUnsavedChanges && !isPending;
  const canPublish = !isPending && !isPublishing && (hasUnsavedChanges || workflow.activeVersionId !== workflow.version.id);

  const showBlockedNodes = (blocked: Error) => {
    if (!(blocked instanceof CredentialsNotUsableError)) return;
    setIssues(blocked.messages);
    void flyToNodes(blocked.nodeIds);
  };

  const saveGraph = (onSaved?: (saved: WorkflowResponse) => void) =>
    save(
      { baseVersionId: workflow.version.id, ...graph },
      {
        onSuccess: (saved) => {
          toast.custom(() => <SavedToast workflow={saved} />, { duration: SAVED_TOAST_DURATION });
          onSaved?.(saved);
        },
        onError: showBlockedNodes,
      },
    );

  const dismissRunError = () => {
    resetRun();
    resetPublish();
    setPreflight(null);
    setIssues([]);
  };

  // Runs and publishes use the caller's own accounts, so a node bound to someone else's stops them before any request.
  const blockOnLockedNodes = (title: string) => {
    if (!lockedNodes.length) return false;
    const blocked = new CredentialsNotUsableError(lockedNodes);
    setPreflight({ title, error: blocked });
    showBlockedNodes(blocked);
    return true;
  };

  // Runs and publishes act on a saved version, so pending changes are saved first.
  const runGraph = () => {
    resetPublish();
    setPreflight(null);
    if (blockOnLockedNodes('Run as yourself')) return;
    const run = (versionId: string) => startRun(versionId, { onError: showBlockedNodes });
    if (hasUnsavedChanges) saveGraph((saved) => run(saved.version.id));
    else run(workflow.version.id);
  };

  const publishVersion = (target: WorkflowResponse) =>
    publish(target.version.id, {
      onSuccess: () => {
        const publishedAt = new Date();
        toast.custom(() => <PublishedToast workflow={target} publishedAt={publishedAt} />, { duration: PUBLISHED_TOAST_DURATION });
      },
      onError: showBlockedNodes,
    });

  const publishGraph = () => {
    dismissRunError();
    if (blockOnLockedNodes('Publish as yourself')) return;
    if (hasUnsavedChanges) saveGraph(publishVersion);
    else publishVersion(workflow);
  };

  useSaveShortcut(() => {
    if (canSave) saveGraph();
  });

  return (
    <header className='animate-in fade-in slide-in-from-top-2 fill-mode-both relative z-10 flex items-center gap-4 border-b px-6 py-3 duration-500'>
      <EditorTitle workflowId={workflowId} />
      <WorkflowViewTabs workflowId={workflowId} />
      {/* Stacked like an instrument readout, and the first thing to give way when the bar runs out of room. */}
      <div className='flex min-w-0 flex-col gap-1'>
        <SaveStatus
          key={workflow.version.number}
          isSaving={isPending}
          hasUnsavedChanges={hasUnsavedChanges}
          versionNumber={workflow.version.number}
        />
        <PublishStatus workflowId={workflowId} />
      </div>
      <div className='flex shrink-0 items-center gap-2'>
        {!canUpdate && <ViewOnlyBadge ownerName={workflow.owner.name} />}
        <WorkflowShareButton workflowId={workflowId} />
        {canActivate && workflow.activeVersionId && <DeactivateWorkflowDialog workflowId={workflowId} workflowName={workflow.name} />}
        <AssistantToggleButton />
        {canExecute && (
          <RunButton
            disabled={isPending || isRunning || isAutomaticOnly}
            disabledReason={isAutomaticOnly ? AUTOMATIC_ONLY_RUN_REASON : undefined}
            isRunning={isRunning}
            lockedCount={lockedNodes.length}
            onClick={runGraph}
          />
        )}
        {canActivate && <PublishButton disabled={!canPublish} isPublishing={isPublishing} lockedCount={lockedNodes.length} onClick={publishGraph} />}
        {canUpdate && <SaveButton disabled={!canSave} isSaving={isPending} onClick={() => saveGraph()} />}
      </div>
      {(isPending || isStarting || isPublishing) && <ProgressScanLine />}
      {error && <SaveErrorPanel workflowId={workflowId} error={error} onReloaded={reset} />}
      {runError && <IssuesErrorPanel error={runError} blockedTitle='Run blocked' failedTitle='Run not started' onDismiss={dismissRunError} />}
      {publishError && (
        <IssuesErrorPanel error={publishError} blockedTitle='Publish blocked' failedTitle='Not published' onDismiss={dismissRunError} />
      )}
      {preflight && (
        <IssuesErrorPanel error={preflight.error} blockedTitle={preflight.title} failedTitle={preflight.title} onDismiss={dismissRunError} />
      )}
      <UnsavedChangesDialog hasUnsavedChanges={hasUnsavedChanges} />
    </header>
  );
};
