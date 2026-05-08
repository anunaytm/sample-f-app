import { useState } from "react"
const counter= () => {
     const [count, setcount] =useState(0);
     const incresese = () => {
        setcount(count+ 1);
     }
  return (
    
    <>
    <h1>{count}</h1>
    <button onClick={incresese}>Count</button>

    </>
  );
};
export default counter;
