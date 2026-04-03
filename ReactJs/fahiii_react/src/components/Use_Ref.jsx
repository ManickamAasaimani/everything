import { useRef } from "react";

const Use_Ref = () => {
    const inputRef = useRef(null);
    const handleClick = () => {
        inputRef.current.focus();
    }   
    return (
        <div>
            <h1>Use Ref</h1>

            <input ref={inputRef} type="text" placeholder="Enter text" />
            <button onClick={handleClick}>Focus Input</button>
        </div>
    )
}
export default Use_Ref
