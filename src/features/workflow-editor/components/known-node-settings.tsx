import { FC, Suspense } from 'react';

import { EditFieldsPreview } from './edit-fields-preview';
import { NodeCredentialField } from './node-credential-field';
import { NodeNameInput } from './node-name-input';
import { NodeParametersForm } from './node-parameters-form';
import { NodeRunData } from './node-run-data';
import { NodeRunIssues } from './node-run-issues';
import { NodeSettingsHeader } from './node-settings-header';
import { NodeTypeIcon } from './node-type-icon';
import { RunDataLoading } from './run-data-loading';
import { EDIT_FIELDS_TYPE } from '../constants/workflow-editor.constants';
import { useMissingLabels } from '../hooks/use-missing-labels';
import { useRouteWorkflow } from '../hooks/use-route-workflow';
import { useWorkflowRun } from '../hooks/use-workflow-run';
import { CanvasNode, WorkflowNodeType } from '../types/workflow-editor.types';
import { isIssueForNode } from '../utils/run-issues';

import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import { cn } from '@/shared/utils/cn';

interface KnownNodeSettingsProps {
  node: CanvasNode;
  nodeType: WorkflowNodeType;
}

export const KnownNodeSettings: FC<KnownNodeSettingsProps> = ({ node, nodeType }) => {
  const { execution, runsByNode, issues } = useWorkflowRun();
  const runs = runsByNode.get(node.id);
  const nodeIssues = issues.filter((issue) => isIssueForNode(issue, node.data.name));
  const missingCount = useMissingLabels(nodeType, node.data).length;
  const canUpdate = useRouteWorkflow().permissions.includes(WORKFLOW_PERMISSIONS.UPDATE);
  // A disabled fieldset turns every control inside read-only for people who can't edit, without each control knowing.
  const parameters = (
    <fieldset disabled={!canUpdate} className='flex min-w-0 flex-col gap-6'>
      <p className='text-muted-foreground text-xs leading-snug'>{nodeType.description}</p>
      {nodeType.credentials?.map(({ name }) => (
        <NodeCredentialField key={name} node={node} credentialTypeName={name} />
      ))}
      {nodeType.properties.length ? (
        <NodeParametersForm node={node} nodeType={nodeType} />
      ) : (
        <p className='text-muted-foreground text-xs'>This node has no settings.</p>
      )}
      {nodeType.type === EDIT_FIELDS_TYPE && <EditFieldsPreview node={node} />}
    </fieldset>
  );

  return (
    <>
      <NodeSettingsHeader
        eyebrow='Node settings'
        icon={<NodeTypeIcon icon={nodeType.icon} className='text-primary-soft size-5' />}
        title={
          <fieldset disabled={!canUpdate} className='contents'>
            <NodeNameInput node={node} />
          </fieldset>
        }
        typeLabel={`${nodeType.displayName} · v${nodeType.version}`}
        status={
          <>
            <span className={cn('size-1.5 rounded-full', missingCount ? 'bg-destructive animate-pulse' : 'bg-primary-soft')} />
            {missingCount ? `${missingCount} required ${missingCount === 1 ? 'field' : 'fields'} empty` : 'All required fields set'}
          </>
        }
      />
      {nodeIssues.length > 0 && <NodeRunIssues issues={nodeIssues} />}
      {/* Tabs mount once per run and pick their tab then, so results arriving never pull the user out of the form. */}
      {execution ? (
        <Tabs defaultValue={runs ? 'run' : 'parameters'} className='gap-5'>
          <TabsList className='w-full'>
            <TabsTrigger value='parameters'>Parameters</TabsTrigger>
            <TabsTrigger value='run'>Run data</TabsTrigger>
          </TabsList>
          <TabsContent value='parameters'>{parameters}</TabsContent>
          <TabsContent value='run'>
            {runs ? (
              <Suspense fallback={<RunDataLoading />}>
                <NodeRunData executionId={execution.id} node={node} runs={runs} />
              </Suspense>
            ) : (
              <p className='text-muted-foreground font-mono text-[10px] tracking-widest uppercase'>No runs in this execution yet</p>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        parameters
      )}
    </>
  );
};
