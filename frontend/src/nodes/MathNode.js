import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: 'a',
      style: { top: `${100 / 3}%` },
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'b',
      style: { top: `${200 / 3}%` },
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'result',
    },
  ];

  return (
    <BaseNode id={id} title="Math" handles={handles} style={{ width: 260, minHeight: 110 }}>
      <label>
        Operation:
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
        </select>
      </label>
    </BaseNode>
  );
};
