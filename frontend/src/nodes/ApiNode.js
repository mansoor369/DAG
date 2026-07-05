import { useState } from "react";
import { Position } from "reactflow";


import BaseNode from "./BaseNode";



export const ApiNode = ({ id, data }) => {
    const [method, setMethod] = useState(data?.method || 'GET')
    const [url, setUrl] = useState(data?.url || "http://localhost:8000")

    const handles = [
        {
            type: 'target',
            position: Position.Left,
            id: 'request'
        },
        {
            type: 'source',
            position: Position.Right,
            id: 'response'
        },
    ];

    return (
        <BaseNode className="" id={id} title="API" handles={handles} style={{ width: 300, minHeight: 130 }}>
           <div style={{display:'flex',flexDirection:'column'}}>
            <label>
                Method: <select value={method} onChange={(e)=>setMethod(e.target.value)}>
                    <option value='GET'>GET</option>
                    <option value='POST'>POST</option>
                </select>
            </label>
             <label>
                URL: <input value={url} type="text" onChange={(e)=>setUrl(e.target.value)} />
            </label>
            </div>
        </BaseNode>
    )
}
