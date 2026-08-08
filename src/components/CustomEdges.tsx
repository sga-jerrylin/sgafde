import React from 'react';
import { BaseEdge, EdgeProps, getSmoothStepPath } from '@xyflow/react';

export const AnimatedStepEdge: React.FC<EdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  selected,
}) => {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      {/* Background line */}
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: selected ? '#0D9488' : '#CBD5E1',
          strokeWidth: selected ? 2.5 : 1.5,
        }}
      />

      {/* Animated pulsing teal overlay line */}
      <path
        d={edgePath}
        fill="none"
        stroke="#0D9488"
        strokeWidth={2}
        strokeDasharray="6 6"
        className="animate-pulse-flow"
        style={{
          opacity: selected ? 1 : 0.65,
        }}
      />
    </>
  );
};
