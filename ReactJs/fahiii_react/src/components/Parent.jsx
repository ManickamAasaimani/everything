import React from "react";
import Child from "./Child";
const Parent = () => {
    const data="Hello from Parent Component";
    return (
       <>

        <Child data={data} />

       </>
    )
}
export default Parent