import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: 'input',
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'true',
      style: { top: `${100 / 3}%` },
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'false',
      style: { top: `${200 / 3}%` },
    },
  ];

  return (
    <BaseNode id={id} title="Condition" handles={handles} style={{ width: 280, minHeight: 110 }}>
      <label>
        Rule:
        <select value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="greaterThan">Greater Than</option>
        </select>
      </label>
    </BaseNode>
  );
};
