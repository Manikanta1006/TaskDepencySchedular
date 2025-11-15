import React from 'react'
import "./Input.css"
function Input() {

     const dispatch = useDispatch();

  const [vertices, setVertices] = useState("");
  const [edges, setEdges] = useState("");

  const handleSubmit = () => {
    const graphData = {
      vertices: parseInt(vertices),
      edges: JSON.parse(edges)   // like [[0,1],[1,2]]
    };

    dispatch(getTopoOrder(graphData));
  };
  
  return (
    <div>
       <div style={{ marginBottom: "20px" }}>
      <h3>Enter Graph Data</h3>

      <input
        type="number"
        placeholder="Number of Vertices"
        value={vertices}
        onChange={(e) => setVertices(e.target.value)}
      /><br /><br />

      <textarea
        placeholder='Edges example: [[0,1],[1,2],[2,3]]'
        rows="4"
        cols="40"
        value={edges}
        onChange={(e) => setEdges(e.target.value)}
      /><br /><br />

      <button onClick={handleSubmit}>Get Topological Order</button>
    </div>
    </div>
  )
}

export default Input
