import React from 'react'
import "./Result.css"
function Result() {
    const { order, loading, error } = useSelector((state) => state.topo);

  return (
    <div>
       <div>
      <h3>Result</h3>

      {loading && <p>Calculating...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {order.length > 0 && (
        <p>Topological Order: {order.join(" → ")}</p>
      )}
    </div>
    </div>
  )
}

export default Result
