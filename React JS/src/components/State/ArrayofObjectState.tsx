import {useState} from "react";

interface User{
    id:string|number;
    name:string;
    age:number;
}

function ArrayofObject(){
    const [user, setUser] = useState<User[]>([
        { id: "A01", name: "Prerit", age:24 },
        { id: "A02", name: "Hardik", age:19 }
    ]);
    const newUser = { id: "A03", name: "Rahul", age:20 };
    const add = () => setUser([...user, newUser])
    const remove = () => setUser(user.filter(item => item.id !== "A03"));
    const update = () => setUser(user.map(user => user.id === "A03"? {...user, name:"Mohan"} : user));

    return(
        <>
            <h4>Array of Objects</h4>

            {user.map(user => (
                <div key={user.id}>
                    <p>Name:{user.name}, Age:{user.age}</p>
                </div>
            ))}

            <button onClick={add}>Add User</button>
            <button onClick={remove}>Remove User</button>
            <button onClick={update}>Update User</button>
        </>
    );
}
export default ArrayofObject;