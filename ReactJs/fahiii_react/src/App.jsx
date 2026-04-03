import { useState } from 'react'
import ClasssCom from './components/ClasssCom'
import Fun_com from './components/Fun_com'
import Use_State from './components/Use_State'
import Use_Efct from './components/Use_Efct'
import Use_Ref from './components/Use_Ref'
import Parent from './components/Parent'
import Child from './components/Child'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>java</h1> 
     
      <Parent  />
      <Child />
      

    </>
  )
}

export default App
