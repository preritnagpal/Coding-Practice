import {useState} from "react";

function Counter2(){
    const [state, setState] = useState<number>(0);
    const increase = () => setState(prev => prev+1);
    const decrease = () => setState(prev => prev-1);
    const reset = () => setState(prev => prev*0);

    return(
        <>
            <h2>Functional State Update</h2>
            <h3>{state}</h3>
            <button onClick = {increase}>Increase</button>
            <button onClick = {decrease}>Decrease</button>
            <button onClick = {reset}>Reset</button>
        </>
    );
}
export default Counter2;