import { FC, useState } from 'react';
import { useParams } from '@tanstack/react-router';
import { Undo2 } from 'lucide-react';

import { LockedCredentialCard } from './locked-credential-card';
import { NodeTypeIcon } from './node-type-icon';
import { useSetNodeCredential } from '../hooks/use-set-node-credential';
import { useWorkflow } from '../hooks/use-workflow';
import { CanvasNode } from '../types/workflow-editor.types';
import { buildNodeReturnTo } from '../utils/build-node-return-to';

import { CredentialPicker, findCredentialType, useCredentialTypes } from '@/features/workflow-credentials/public';
import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';
import { Button } from '@/shared/components/ui/button';

interface NodeCredentialFieldProps {
  node: CanvasNode;
  credentialTypeName: string;
}

// A node bound to someone else's account shows it sealed. An editor can swap in one of their own (the picker picks
// it if they have just one) and switch back until they save.
export const NodeCredentialField: FC<NodeCredentialFieldProps> = ({ node, credentialTypeName }) => {
  const credentialType = findCredentialType(useCredentialTypes(), credentialTypeName);
  const { workflowId } = useParams({ from: '/_authenticated/workflows/$workflowId' });
  const workflow = useWorkflow(workflowId);
  const setNodeCredential = useSetNodeCredential();
  const [replacedId, setReplacedId] = useState<string>();
  const icon = <NodeTypeIcon icon={credentialType.icon} className='size-4' />;
  const canUpdate = workflow.permissions.includes(WORKFLOW_PERMISSIONS.UPDATE);
  const value = node.data.credentials[credentialTypeName]?.id;
  const locked = workflow.credentials.find(({ id, usable }) => id === value && !usable);
  // Switching back only helps until a save: after it, their account would be a new binding the backend refuses.
  const savedId = workflow.version.nodes.find(({ id }) => id === node.id)?.credentials[credentialTypeName]?.id;
  const replaced = replacedId === savedId ? workflow.credentials.find(({ id }) => id === replacedId) : undefined;

  if (locked && replacedId !== locked.id)
    return (
      <LockedCredentialCard
        credential={locked}
        displayName={credentialType.displayName}
        icon={icon}
        onUseOwn={canUpdate ? () => setReplacedId(locked.id) : undefined}
      />
    );

  // Without update access the picker stays disabled, and an empty one must not auto-pick an account into the canvas.
  if (!canUpdate && value === undefined)
    return (
      <p className='text-muted-foreground font-mono text-[10px] tracking-widest uppercase'>{credentialType.displayName} account · none picked yet</p>
    );

  return (
    <div className='flex flex-col gap-2'>
      <CredentialPicker
        credentialType={credentialType}
        icon={icon}
        value={value === replacedId ? undefined : value}
        onChange={(credentialId) => setNodeCredential(node.id, credentialTypeName, credentialId)}
        fallbackReturnTo={buildNodeReturnTo(workflowId, node.id, credentialTypeName)}
      />
      {replaced && (
        <Button
          variant='ghost'
          size='xs'
          className='text-muted-foreground self-start'
          onClick={() => {
            setNodeCredential(node.id, credentialTypeName, replaced.id);
            setReplacedId(undefined);
          }}>
          <Undo2 />
          Switch back to {replaced.ownerName}’s account
        </Button>
      )}
    </div>
  );
};
