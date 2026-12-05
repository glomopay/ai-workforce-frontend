import { use } from 'react';

import { SharingContext } from '../contexts/sharing.context';

export const useSharing = () => {
  const sharing = use(SharingContext);
  if (!sharing) throw new Error('useSharing must be used inside ShareDialog');
  return sharing;
};
