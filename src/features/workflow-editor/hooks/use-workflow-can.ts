import { useWorkflow } from './use-workflow';

import { WorkflowPermission } from '@/features/workflows/public';

// Access always comes from `permissions`, never from the role name, so new roles need no frontend change.
export const useWorkflowCan = (workflowId: string, permission: WorkflowPermission) => useWorkflow(workflowId).permissions.includes(permission);
