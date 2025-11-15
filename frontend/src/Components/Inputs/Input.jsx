import React, { useState } from 'react';
import "./Input.css";
import { useDispatch } from 'react-redux';
import { getTopoOrder } from '../../features/InputSlice/inputSlice';
import { getalltopos } from '../../features/Result/ResultSlice';
 
function Input() {

  const dispatch = useDispatch();
  const [vertices, setVertices] = useState("");
  const [edges, setEdges] = useState("");

  const handleSubmit = () => {
    const graphData = {
      vertices: parseInt(vertices),
      edges: JSON.parse(edges)
    };
    dispatch(getTopoOrder(graphData));

     dispatch(getalltopos())
  };

  return (
    <div className="input_outer">
      <h3 className="input_title">Enter Data</h3>

      <input
        type="number"
        className="input_fields"
        placeholder="Number of Vertices"
        value={vertices}
        onChange={(e) => setVertices(e.target.value)}
      />

      <textarea
        className="input_fields textarea_box"
        placeholder='Edges example: [[0,1],[1,2],[2,3]]'
        rows="4"
        value={edges}
        onChange={(e) => setEdges(e.target.value)}
      />

      <button className="submit_btn" onClick={handleSubmit}>
        Get Order
      </button>
    </div>
  );
}

export default Input;
