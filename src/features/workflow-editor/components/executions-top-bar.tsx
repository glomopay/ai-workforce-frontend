import { FC } from 'react';

import { EditorTitle } from './editor-title';
import { PublishStatus } from './publish-status';
import { WorkflowShareButton } from './workflow-share-button';
import { WorkflowViewTabs } from './workflow-view-tabs';

interface ExecutionsTopBarProps {
  workflowId: string;
}

export const ExecutionsTopBar: FC<ExecutionsTopBarProps> = ({ workflowId }) => (
  <header className='animate-in fade-in slide-in-from-top-2 fill-mode-both relative z-10 flex items-center gap-6 border-b px-6 py-3 duration-500'>
    <EditorTitle workflowId={workflowId} />
    <WorkflowViewTabs workflowId={workflowId} />
    <PublishStatus workflowId={workflowId} />
    <WorkflowShareButton workflowId={workflowId} />
  </header>
);
