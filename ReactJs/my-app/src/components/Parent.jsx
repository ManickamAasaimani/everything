import react from 'react'
import Child from './Child'   // if Child is in same folder

const Parent = () => {
  const obj = [
    { name: "John", age: 30 },
    { name: "Jane", age: 25 },
    { name: "Bob", age: 40 }
  ]

  const styl = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "yellow"
  }

  return (
    <div style={styl}>
      <h1>Parent Component</h1>

      {obj.map((item, index) => (
        <div key={index}>
          <p>index :{index}</p>
          <p>Name: {item.name}</p>
          <p>Age: {item.age}</p>
        </div>
      ))}

      <hr />

      {/* ✅ Passing data to child */}
      
      <Child data={obj} />
    </div>
  )
}

export default Parent
