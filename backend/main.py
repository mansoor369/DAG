from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:3000"],
    allow_credentials = True,
    allow_methods= ["*"],
    allow_headers= ["*"]
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def is_dag(nodes, edges):
    
    graph= {}
    
    for node in nodes:
        graph[node["id"]] = [] 
        
    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")

        if source in graph and target in graph:
            graph[source].append(target)

    visiting = set()
    visited = set()
    
    def has_cycle(node):
        if node in visiting:
           return True
        if node in visited:
           return False
        visiting.add(node)
        for neighbor in graph[node]:
            if has_cycle(neighbor):
                return True
        visiting.remove(node)
        visited.add(node)
        return False
    
    
    for node in graph:
        if has_cycle(node):
            return False
    return True


    
@app.post('/pipelines/parse')
def parse_pipeline(pipeline: dict):
    nodes = pipeline.get("nodes",[])
    edges = pipeline.get('edges',[])
    
    
    return {
        "num_nodes":len(nodes),
        "num_edges":len(edges),
        "is_dag":is_dag(nodes,edges),
    } 
