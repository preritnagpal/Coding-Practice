import {useState} from "react";

function Counter(){
    const [state, setState] = useState<number>(0);
    const increase = () => setState(state+1);
    const decrease = () => setState(state-1);
    const reset = () => setState(state*0 );

    return(
        <>
            <h2>Normal State</h2>
            <h3>{state}</h3>
            <button onClick = {increase}>Increase</button>
            <button onClick = {decrease}>Decrease</button>
            <button onClick = {reset}>Reset</button>
        </>
    );
}
export default Counter;