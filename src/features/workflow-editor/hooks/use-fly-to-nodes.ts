import { useReactFlow } from '@xyflow/react';

import { FLY_TO_NODE_DURATION, FLY_TO_NODE_HOLD, FLY_TO_NODE_LIMIT } from '../constants/workflow-editor.constants';

// React Flow animates the viewport in JavaScript, which the CSS reduced-motion rule doesn't reach.
const PREFERS_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Flies the canvas to each node in turn (up to a limit), holding on it, then frames them all. Under reduced motion it
// only frames them.
export const useFlyToNodes = () => {
  const { fitView } = useReactFlow();

  return async (nodeIds: string[]) => {
    const duration = PREFERS_REDUCED_MOTION ? 0 : FLY_TO_NODE_DURATION;
    if (!PREFERS_REDUCED_MOTION && nodeIds.length > 1)
      for (const id of nodeIds.slice(0, FLY_TO_NODE_LIMIT)) {
        await fitView({ nodes: [{ id }], duration, maxZoom: 1 });
        await wait(FLY_TO_NODE_HOLD);
      }
    await fitView({ nodes: nodeIds.map((id) => ({ id })), duration, maxZoom: 1 });
  };
};
