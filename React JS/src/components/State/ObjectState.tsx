import {useState} from "react";

interface User{
    name:string;
    age:number;
    city:string;
}
function Userfn(){
    const [user, setUser] = useState<User>({name:"Prerit", age:24, city:"Bareilly"});
    const handleName = () => setUser({
        ...user, name:"Hardik"
    });
    return(
        <>
            <h3>Object State</h3>
            <h4>{user.name}</h4>
            <h4>{user.age}</h4>
            <h4>{user.city}</h4>
            <button onClick = {handleName}>Change Name</button>
            <button onClick = {() => {
                setUser({...user, age:19});
            }}>Change Age</button>
            <button onClick = {() => {
                setUser({...user, city:"Delhi"});
            }}>Change City</button>
        </>
    );
}
export default Userfn;