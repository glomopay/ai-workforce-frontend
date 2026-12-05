import { FC } from 'react';
import { Outlet, useParams } from '@tanstack/react-router';

import { useWorkflowAccessSync } from '../hooks/use-workflow-access-sync';

// Wraps the editor and the run history, so both follow access changes made elsewhere.
export const WorkflowAccessLayout: FC = () => {
  useWorkflowAccessSync(useParams({ from: '/_authenticated/workflows/$workflowId' }).workflowId);

  return <Outlet />;
};
