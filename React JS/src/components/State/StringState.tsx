import {useState} from "react";

function StringState(){
    const [name, setName] = useState<string>("");
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => setName(e.target.value);
    const reset = () => setName("");
    return(
        <>
        <h4> String State</h4>
            <input 
                type = "text"
                value = {name}
                onChange = {handleChange}
                placeholder = "Please Enter Your Name"
            />
            <h4>Hello, {name}</h4>
            <button onClick = {reset}>Reset</button>
        </>
    );
}
export default StringState;