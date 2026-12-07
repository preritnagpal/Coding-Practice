type User = {
    name:String;
    age:number;
}
function User({name, age}:User){
    return(
        <>
            <p>{name}, {age}</p>
        </>
    );
}
function PropsDestructing(){
    return(
        <div>
            <h4>Props Destructing</h4>
            <User name = "Prerit" age = {24} />
            <User name = "Hardik" age = {19} />
        </div>
    );
}
export default PropsDestructing;