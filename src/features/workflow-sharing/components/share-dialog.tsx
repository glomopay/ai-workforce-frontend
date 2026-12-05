import { FC, useState } from 'react';

import { MemberAvatarStack } from './member-avatar-stack';
import { MemberList } from './member-list';
import { PeopleSearch } from './people-search';
import { ShareDialogHeader } from './share-dialog-header';
import { SharingFacts } from './sharing-facts';
import { SharingStatusLine } from './sharing-status-line';
import { TransferOwnershipDialog } from './transfer-ownership-dialog';
import { SharingContext } from '../contexts/sharing.context';
import { useMembers } from '../hooks/use-members';
import { MemberChange, SharedWorkflow } from '../types/workflow-sharing.types';

import { useCurrentUser } from '@/features/auth/public';
import { WORKFLOW_PERMISSIONS } from '@/features/workflows/public';
import { Button } from '@/shared/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/shared/components/ui/dialog';
import { ScrollArea } from '@/shared/components/ui/scroll-area';

interface ShareDialogProps {
  workflow: SharedWorkflow;
  onAccessChange: (change: MemberChange) => void;
  onLeft: (change: MemberChange) => void;
}

// Every member opens it. What they can change comes from `permissions`: sharers manage the list, everyone else reads it.
export const ShareDialog: FC<ShareDialogProps> = ({ workflow, onAccessChange, onLeft }) => {
  const members = useMembers(workflow.id);
  const currentUser = useCurrentUser();
  const [announcement, setAnnouncement] = useState('');
  const [highlight, setHighlight] = useState<{ userId: string; key: number } | null>(null);
  const canShare = workflow.permissions.includes(WORKFLOW_PERMISSIONS.SHARE);
  const canTransfer = workflow.permissions.includes(WORKFLOW_PERMISSIONS.TRANSFER);

  const sharing = {
    workflow,
    currentUserId: currentUser.id,
    onAccessChange,
    onLeft,
    announce: setAnnouncement,
    highlight: (userId: string) => setHighlight({ userId, key: Date.now() }),
  };

  return (
    <SharingContext value={sharing}>
      <Dialog onOpenChange={() => setAnnouncement('')}>
        <DialogTrigger asChild>
          <Button
            variant='outline'
            className='border-primary-soft/40'
            aria-label={`${canShare ? 'Share' : 'Members'}, ${members.length} with access`}>
            <MemberAvatarStack members={members} />
            {canShare ? 'Share' : 'Members'}
          </Button>
        </DialogTrigger>
        {/* Pinned near the top rather than centred, so results and new members grow it downwards without shifting it. */}
        <DialogContent className='top-[8dvh] flex max-h-[84dvh] translate-y-0 flex-col gap-0 overflow-hidden p-0 sm:max-w-xl'>
          <ShareDialogHeader members={members} />
          <ScrollArea className='min-h-0 flex-1'>
            <div className='flex flex-col gap-5 px-6 py-5'>
              {canShare && <PeopleSearch members={members} />}
              <MemberList members={members} highlight={highlight} />
              <SharingFacts ownerName={workflow.owner.name} />
            </div>
          </ScrollArea>
          <footer className='bg-muted/40 flex items-center gap-3 border-t px-6 py-3'>
            <SharingStatusLine announcement={announcement} />
            {canTransfer && <TransferOwnershipDialog members={members} />}
          </footer>
        </DialogContent>
      </Dialog>
    </SharingContext>
  );
};
