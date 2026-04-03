
import { useState } from 'react'
import { useEffect } from 'react'

const UseStat = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("useEffect called")
  }, [count])
return (
  
  <div>
    <h1>UseState Component</h1>
      <p>Count: {count}</p>
      <input type="text" value={count} onChange={(e) => setCount(Number(e.target.value))} />
    
    
    
    
    
    
    
    
    
    
    
    
    
    
      <button onClick={() => setCount(count - 10)}>Decrement</button>
      <button onClick={() => setCount(count + 10)}>Increment</button><br />
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount(250)}>Set to 250</button>
    </div>
  )
}
export default UseStat
