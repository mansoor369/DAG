import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const LLMNode = ({ id, data }) => {


  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: 'system',
      style: { top: `${100 / 3}%` },
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'prompt',
      style: { top: `${200 / 3}%` },

    },
    {
      type: 'source',
      position: Position.Right,
      id: 'response',
    }
  ];

  return (
    <BaseNode title='LLM' handles={handles} id={id} style={{ width: 220, minHeight: 105 }}>

      <div>
        <span>This is a LLM.</span>
      </div>
    </BaseNode>
  );
}
