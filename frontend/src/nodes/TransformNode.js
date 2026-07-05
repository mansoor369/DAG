import { Position } from "reactflow";
import { useState } from "react";


import BaseNode from "./BaseNode";

export const TransformNode = ({id,data }) => {
        const [Transformation,setTransformation] = useState(data?.transform || 'uppercase' )

        const handles = [
            {
                type:'target',
                position:Position.Left,
                id:'Transform input'
            },
            {
                type:'source',
                position:Position.Right,
                id:'output'
            }
        ];

    return (
        <BaseNode id={id} handles={handles} title="Transformation" style={{ width: 280, minHeight: 110 }}>
                <label>
                    Transform: <select value={Transformation} onChange={(e)=>setTransformation(e.target.value)}>
                        <option value='uppercase' >Uppercase</option>
                        <option value='lowercase'>LowerCase</option>
                        <option value='trim'>Trim</option>
                    </select>
                </label>


        </BaseNode>
        
    )
}
