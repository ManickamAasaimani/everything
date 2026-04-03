const Child = ({ data = [] }) => {
  const st = {
    color: "blue",
    fontSize: "18px",
    backgroundColor: "lightgray"
  }

  return (
    <div style={st}>
      <h2>Child Component</h2>

      {data.map((item, index) => (
        <div key={index}>
          <p>Name: {item.name}</p>
          <p>Age: {item.age} child </p>
        </div>
      ))}
    </div>
  )
}

export default Child
