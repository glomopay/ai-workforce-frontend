import { FC } from 'react';

import { AssistantPanel } from './assistant-panel';
import { NodePalette } from './node-palette';
import { ReadOnlyDock } from './read-only-dock';
import { useWorkflowAssistant } from '../hooks/use-workflow-assistant';
import { useWorkflowCan } from '../hooks/use-workflow-can';

import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';

interface EditorDockProps {
  workflowId: string;
}

// The assistant takes the palette's column, so opening it never squeezes the canvas further.
export const EditorDock: FC<EditorDockProps> = ({ workflowId }) => {
  const isAssistantOpen = useWorkflowAssistant().isOpen;
  const canUpdate = useWorkflowCan(workflowId, WORKFLOW_PERMISSIONS.UPDATE);
  if (isAssistantOpen) return <AssistantPanel workflowId={workflowId} />;

  return canUpdate ? <NodePalette /> : <ReadOnlyDock workflowId={workflowId} />;
};
