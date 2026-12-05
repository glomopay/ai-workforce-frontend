import { MemberChange } from '../types/workflow-sharing.types';

import { WorkflowPerson } from '@/features/workflows/public';

// The backend only switches a workflow off when the person it ran as lost the right to run it.
export const describeDeactivation = ({ workflowDeactivated }: MemberChange, activatedBy: WorkflowPerson | null) =>
  workflowDeactivated ? ` It ran as ${activatedBy?.name ?? 'them'}, who can no longer run it, so it was switched off.` : '';
