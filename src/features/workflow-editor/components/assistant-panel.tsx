import { FC, useState } from 'react';

import { AssistantComposer } from './assistant-composer';
import { AssistantHeader } from './assistant-header';
import { AssistantReadOnlyNote } from './assistant-read-only-note';
import { AssistantThread } from './assistant-thread';
import { useWorkflowCan } from '../hooks/use-workflow-can';

import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';

interface AssistantPanelProps {
  workflowId: string;
}

// nokey stops React Flow from deleting the selected node on Backspace while typing. overflow-hidden clips the
// drifting glow, which otherwise pushes past the panel and scrolls the whole page.
export const AssistantPanel: FC<AssistantPanelProps> = ({ workflowId }) => {
  const [draft, setDraft] = useState('');
  const canUpdate = useWorkflowCan(workflowId, WORKFLOW_PERMISSIONS.UPDATE);

  return (
    <aside className='bg-sidebar nokey animate-in fade-in slide-in-from-right-4 fill-mode-both relative flex w-[26rem] shrink-0 flex-col overflow-hidden border-l duration-500'>
      <span className='bg-primary/20 animate-aurora pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl' />
      <AssistantHeader workflowId={workflowId} canClear={canUpdate} />
      <AssistantThread workflowId={workflowId} onPickPrompt={canUpdate ? setDraft : undefined} />
      {canUpdate ? <AssistantComposer workflowId={workflowId} draft={draft} onDraftChange={setDraft} /> : <AssistantReadOnlyNote />}
    </aside>
  );
};
