import { useState } from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";




export const FilterNode = ({ id, data }) => {
    const [filter, setFilter] = useState(data?.filter || 'contains');

    const handles = [
        {
            type: 'target',
            position: Position.Left,
            id: 'input'
        },
        {
            type: 'source',
            position: Position.Right,
            id: 'output'
        }
    ];

    return (
        <BaseNode id={id} handles={handles} title="Filter" style={{ width: 260, minHeight: 110 }}>

            <label htmlFor="FilterSelect">
                Rule: <select id="FilterSelect" value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="contains">Contains</option>
                <option value="equals">Equals</option>
                <option value="startsWith">Starts With</option>
            </select>
            </label>

           

        </BaseNode>
    )
}
