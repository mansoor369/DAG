import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';
 

export const TextNode = ({ id, data }) => {

  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const variableRegex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
  const variables = [...currText.matchAll(variableRegex)].map((match)=>match[1]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const lines = currText.split('\n').length;
  const nodeWidth = Math.min(420,Math.max(240,currText.length*7))
  const nodeHeight = Math.min(260,Math.max(130,lines*28+90))
  
  const uniqueVariables = [...new Set(variables)]; 

  const variableHandles = uniqueVariables.map((variable,index)=>({
    type:'target',
    position:Position.Left,
    id:variable,
    style:{
      top: `${((index+1) * 100) / (uniqueVariables.length+1)}%`
    }
  }))
  
  const handles = [ 
    ...variableHandles,                                
    {
      type: 'source',
      position: Position.Right,
      id: 'output'
    }
  ]

  return (
    <BaseNode  title='Text' id={id} handles={handles} style={{ width: nodeWidth, minHeight: nodeHeight }}>

      <div>
        <label>
          Text:
          <textarea className='text-node__textarea'
            value={currText}
            onChange={handleTextChange}
          />
        </label>
      </div>

    </BaseNode>
  );
}
