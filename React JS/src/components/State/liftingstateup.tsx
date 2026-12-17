import {useState} from "react";

interface ChildA{
    name:string;
}
interface ChildB{
    propfn: (name:string) => void;
}

function Parent(){
    const [name, setName] = useState<string>("Prerit");
    return(
        <>
            <h4>Lifting State UP</h4>
            <ChildA name={name} />
            <ChildB propfn = {setName} />
        </>
    );
}

function ChildA({name}:ChildA){
    return(
        <p>{name}</p>
    );
}
function ChildB({propfn}:ChildB){
    return(
        <>
            <button onClick = {() => propfn("Hardik")}>Change Name</button>
        </>
    );
}
export default Parent;