import { createContext } from 'react';

import { MemberChange, SharedWorkflow } from '../types/workflow-sharing.types';

export interface Sharing {
  workflow: SharedWorkflow;
  currentUserId: string;
  // Lets the editor refresh the caller's access and show a deactivation the change caused.
  onAccessChange: (change: MemberChange) => void;
  onLeft: (change: MemberChange) => void;
  // Shown on the dialog's status line and read out by screen readers.
  announce: (message: string) => void;
  highlight: (userId: string) => void;
}

export const SharingContext = createContext<Sharing | null>(null);
