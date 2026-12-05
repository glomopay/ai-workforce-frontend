import { MemberRole } from '../types/workflow-sharing.types';

export const WORKFLOW_SHARING_ENDPOINTS = {
  MEMBERS: (workflowId: string) => `/workflows/${workflowId}/members`,
  MEMBER: (workflowId: string, userId: string) => `/workflows/${workflowId}/members/${userId}`,
  TRANSFER: (workflowId: string) => `/workflows/${workflowId}/transfer`,
  USERS: '/users',
};

export const WORKFLOW_SHARING_QUERY_KEYS = {
  MEMBERS: (workflowId: string) => ['workflows', 'members', workflowId],
  USER_SEARCH: (query: string) => ['users', 'search', query],
};

// The member list is polled so a role change, removal or transfer made in another browser reaches this one.
export const MEMBERS_POLL_INTERVAL = 15_000;

// Matches the backend's search DTO: trimmed, 2–200 characters.
export const USER_SEARCH_MIN_LENGTH = 2;

export const USER_SEARCH_MAX_LENGTH = 200;

export const USER_SEARCH_DEBOUNCE = 250;

export const MEMBER_ROLES: MemberRole[] = ['EDITOR', 'VIEWER'];

export const DEFAULT_MEMBER_ROLE: MemberRole = 'VIEWER';

export const AVATAR_STACK_SIZE = 3;

// What each role can do, for display only: access decisions read the workflow's `permissions`.
export const CAPABILITIES = ['View', 'Edit', 'Run', 'Publish', 'Share'] as const;

export const ROLE_CAPABILITIES = {
  OWNER: ['View', 'Edit', 'Run', 'Publish', 'Share'],
  EDITOR: ['View', 'Edit', 'Run', 'Publish'],
  VIEWER: ['View'],
};

export const ROLE_DESCRIPTIONS = {
  OWNER: 'Everything, including sharing and transferring ownership',
  EDITOR: 'Edits, runs and publishes with their own accounts',
  VIEWER: 'Sees the canvas, runs and outputs',
};

// How long a member row stays highlighted after a search points at it.
export const MEMBER_HIGHLIGHT_DURATION = 2400;

// The header constellation: the owner sits in the core, everyone else on one orbit.
export const CONSTELLATION_ORBIT_RADIUS = 52;

export const CONSTELLATION_MAX_ORBITERS = 8;
