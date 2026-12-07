interface User{
    name:String;
    age:number;
    role:string;
}
interface UserCard{
    user:User;
}
function UserCard({user}:UserCard){
    return(
        <>
            <h6>Name:{user.name}, Age:{user.age}, Role:{user.role}</h6>
        </>
    );
}
function ObjectProps(){
    const user ={
        name:"Prerit",
        age:24,
        role:"Admin"
    }
    return(
        <>
        <h4>Object Props</h4>
        <UserCard user={user} />
        </>
    );
}
export default ObjectProps;