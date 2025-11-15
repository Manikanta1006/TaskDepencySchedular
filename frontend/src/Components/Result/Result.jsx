import React, { useEffect } from "react";
import "./Result.css";
import { useDispatch, useSelector } from "react-redux";
import { getalltopos } from "../../features/Result/ResultSlice";
import { AiFillDelete } from "react-icons/ai";

function Result() {
 
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getalltopos())
  }, [])
  const {Result,loading, error} = useSelector((state)=>state.result)
  // const x = useSelector((state) => state.result)
  // console.log(x, "xyxyxxyx")
  return (
    <div className="result_outer">
      <h3 className="result_title">Result</h3>
      {Result.length > 0 && (
        <div className="result_output">
          {Result.map((item, index) => (
            <p key={item._id} className="list_outer">
              Order {index + 1}: <span>{item.order.join(" → ")}</span>
              <AiFillDelete  className="icon"/>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default Result;
