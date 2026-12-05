import { describe, expect, it } from 'vitest';

import { findLockedCredential, findLockedNodes } from './locked-credentials';
import { WorkflowCredentialRef, WorkflowNode } from '../types/workflow-editor.types';

const theirs: WorkflowCredentialRef = { id: 'cred-a', type: 'gmailOAuth2', name: 'a@glomo.one', ownerName: 'Asha', usable: false };
const mine: WorkflowCredentialRef = { id: 'cred-b', type: 'gmailOAuth2', name: 'b@glomo.one', ownerName: 'Bo', usable: true };

const node = (id: string, credentialId?: string): WorkflowNode => ({
  id,
  name: `Node ${id}`,
  type: 'gmail',
  typeVersion: 1,
  position: [0, 0],
  parameters: {},
  credentials: credentialId ? { gmailOAuth2: { id: credentialId } } : {},
});

describe('findLockedCredential', () => {
  it('returns a credential the caller cannot use', () => {
    expect(findLockedCredential({ gmailOAuth2: { id: 'cred-a' } }, [theirs, mine])).toBe(theirs);
  });

  it('treats usable and unlisted credentials as unlocked', () => {
    expect(findLockedCredential({ gmailOAuth2: { id: 'cred-b' } }, [theirs, mine])).toBeUndefined();
    expect(findLockedCredential({ gmailOAuth2: { id: 'cred-new' } }, [theirs, mine])).toBeUndefined();
  });
});

describe('findLockedNodes', () => {
  it('lists only nodes bound to someone else’s credential', () => {
    expect(findLockedNodes([node('1', 'cred-a'), node('2', 'cred-b'), node('3')], [theirs, mine])).toEqual([{ nodeId: '1', nodeName: 'Node 1' }]);
  });
});
