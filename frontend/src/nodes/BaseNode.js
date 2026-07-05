import { Handle } from "reactflow"


export default function BaseNode({ id, title, children, handles = [], className = "", style = {} }) {
    return (
        <div className={`base-node ${className}`} style={style}>
            
            {handles.map((handle) => (
                <Handle
                    key={handle.id}
                    type={handle.type}
                    position={handle.position}
                    id={`${id}-${handle.id}`}
                    style={handle.style}
                />
            ))}

            <div className="base-node__title">{title}</div>

            <div className="base-node__content">{children}</div>

        </div>
    )

}
