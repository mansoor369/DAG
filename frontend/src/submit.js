
import { useState } from "react";
import { useStore } from "./store";

export const SubmitButton = () => {
    const edges = useStore((state) => state.edges);
    const nodes = useStore((state) => state.nodes);
    const[issubmitting,setIssubmitting] = useState(false);

    const HandleSubmit = async () => {
        try {
            setIssubmitting(true)
        const response = await fetch("http://localhost:8000/pipelines/parse", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nodes,
                edges
            })
        })
        const  result = await response.json();
        
        if(result){
        setIssubmitting(false)   
        }
         alert(
        `Pipeline Analysis:
            Nodes: ${result.num_nodes}
            Edges: ${result.num_edges}
            DAG: ${result.is_dag ? 'Yes' : 'No'}`
    );
        } catch (error) {
            console.log(error)
        }
        finally{
            setIssubmitting(false)
        }
        
    }
    
    return (
        <div className="submit-bar">
            <button className="submit-button" onClick={HandleSubmit} type="button">{issubmitting ? "Submitting": "Submit Pipeline" }</button>
        </div>
    );
}
