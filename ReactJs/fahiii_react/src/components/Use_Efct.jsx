import { useState,useEffect } from "react";
function Use_Efct() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Component mounted");
        return () => {
            console.log("Component unmounted");
        }
    },[count]) 
    
    return (
        <div>
            <h1>Use Effect</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    )
}
export default Use_Efct