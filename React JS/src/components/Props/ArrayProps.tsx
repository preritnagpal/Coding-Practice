type User = {
    id: number | string;
    firstName : string,
    lastName : string,
    age: number,
    city: string
}
interface UserProps{
    user:User[];
}
function UserList({user}:UserProps){
    return(
        <div>
            {user.map((e) => (
                <div key={e.id}>
                    <p>{e.id}, {e.firstName}, {e.lastName}, {e.age}, {e.city} </p>
                </div>
            ))}
        </div>
    );
}
function ArrayProps(){
    const user = [
        {
            id:"A01",
            firstName:"Prerit",
            lastName:"Nagpal",
            age:24,
            city:"Bareilly"
        },
        {
            id:"A02",
            firstName:"Hardik",
            lastName:"Nagpal",
            age:19,
            city:"Bareilly"
        },
    ];
    return (
        <>
            <h4>Array Props</h4>
            <UserList user = {user} />
        </>
        
    );
}
export default ArrayProps;