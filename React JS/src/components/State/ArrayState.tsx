import {useState} from "react";

function Arrayfn(){
    const [arr, setArr] = useState<string[]>(["HTML", "CSS", "Javascript"]);

    return(
        <>
            <h4>Array State</h4>

            {/* Display Array */}
            {arr.map(arr =>(
                <p key={arr}>{arr}</p>
            ))}

             {/* Add item in Array */}
            <button onClick = {() =>{
                setArr([...arr, "React"]);
            }}>Add React</button>

            {/* Remove item from Array */}
            <button onClick = {() =>{
                setArr(arr.filter(arr => arr!=="React"));
            }}>Remove React</button>

            {/* Update item in Array */}
            <button onClick = {() =>{
                setArr(arr.map(arr => (
                    arr === "Javascript" ? arr = "Typescript" : arr 
                )));
            }}>Update Typescript</button>
        </>
    );
}
export default Arrayfn;