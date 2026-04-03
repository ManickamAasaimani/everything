import { useState } from "react";


function Use_State() {
    const [count, setCount] = useState(0)

    return (
        <div>
            <h1>Use State</h1>

            
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    )
}

export default Use_State