import { useParams } from '@tanstack/react-router';

import { useWorkflow } from './use-workflow';

// For components shared by the editor canvas and run replays, which both sit under the workflow route.
export const useRouteWorkflow = () => useWorkflow(useParams({ from: '/_authenticated/workflows/$workflowId' }).workflowId);
