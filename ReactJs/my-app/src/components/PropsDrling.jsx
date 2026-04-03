import react, { useState } from 'react'

export default function PropsDrling() {

const [name] = useState("John")

    return (
        <div>
            <h1>Props Drling</h1>
            <p>Name: {name}</p>
            <ChildComponent1 name={name} />
        </div>
    )
}

const ChildComponent1 = ({ name }) => {
    return (
        <div>
            <h2>Child Component 1</h2>
            <p>Name: {name}</p>
            <ChildComponent2 name={name} />
        </div>
    )
}

const ChildComponent2 = ({ name }) => {
    return (
        <div>
            <h2>Child Component 2</h2>
            <p>Name: {name}</p>
            <ChildComponent3 name={name} />
        </div>
    )
}
const ChildComponent3 = ({ name }) => {
    return (
        <div>
            <h2>Child Component 3</h2>
            <p>Name: {name}</p>
            
        </div>
    )
}