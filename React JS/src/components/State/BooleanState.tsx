import {useState} from "react";

function Boolean(){
    const [bool, setbool] = useState<boolean>(false);
    const toggle = () => {setbool(prev => !prev)};

    return(
        <>
        <h4>Boolean State</h4>
        <button onClick={toggle}>{bool ? "Hide" : "Show"}</button>
        {bool?(<h4>Content is Visible</h4>):(<h4>Content is Hidden</h4>)}
        </>
    );
}
export default Boolean;