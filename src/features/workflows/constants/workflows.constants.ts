import { Circle, Diamond, Plus, Square, Triangle } from 'lucide-react';

export const PIPELINE_STEPS = [
  { title: 'Pick a trigger', description: 'An app event or a manual run starts it.' },
  { title: 'Add nodes', description: 'Actions, branches and loops, dropped on the canvas.' },
  { title: 'Connect them', description: 'Each node reads the output of the nodes before it.' },
  { title: 'Run, then publish', description: 'Test it from the editor, then let events run it.' },
];

export const DIAGRAM_CENTER_Y = 135;

export const TRIGGER_X = 402;

export const TRIGGER_RADIUS = 18;

export const AGENT_X = 603;

export const EVENT_SOURCES = [
  { y: 28, icon: Circle, fill: 'currentColor' },
  { y: 82, icon: Square, fill: 'none' },
  { y: 135, icon: Triangle, fill: 'none' },
  { y: 188, icon: Diamond, fill: 'none' },
  { y: 242, icon: Plus, fill: 'none' },
];

export const DESTINATION_YS = [40, 101, 167, 231];

export const WORKFLOW_NAME_MAX_LENGTH = 200;

export const WORKFLOW_DESCRIPTION_MAX_LENGTH = 2000;

export const WORKFLOWS_ENDPOINT = '/workflows';

export const WORKFLOWS_QUERY_KEYS = {
  LIST: ['workflows', 'list'],
} as const;

export const WORKFLOW_PERMISSIONS = {
  READ: 'workflow:read',
  UPDATE: 'workflow:update',
  EXECUTE: 'workflow:execute',
  ACTIVATE: 'workflow:activate',
  SHARE: 'workflow:share',
  TRANSFER: 'workflow:transfer',
} as const;

export const WORKFLOW_ROLE_LABELS = {
  OWNER: 'Owner',
  EDITOR: 'Editor',
  VIEWER: 'Viewer',
} as const;

export const WORKFLOW_OWNERSHIP_FILTERS = {
  all: 'All',
  mine: 'Owned by you',
  shared: 'Shared with you',
} as const;

export const EMPTY_FILTER_MESSAGES = {
  all: '',
  mine: 'You don’t own any workflows yet. Workflows you create, or that are transferred to you, show up here.',
  shared: 'Nothing is shared with you yet. When someone adds you to a workflow, it shows up here and you get a Slack DM.',
};
