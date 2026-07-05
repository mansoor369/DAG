import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [mode, setMode] = useState(data?.mode || 'concat');

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: 'first',
      style: { top: `${100 / 3}%` },
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'second',
      style: { top: `${200 / 3}%` },
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'merged',
    },
  ];

  return (
    <BaseNode id={id} title="Merge" handles={handles} style={{ width: 260, minHeight: 110 }}>
      <label>
        Mode:
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="concat">Concat</option>
          <option value="combine">Combine</option>
          <option value="append">Append</option>
        </select>
      </label>
    </BaseNode>
  );
};
