interface Users{
    name:string;
    age:number;
}
function Users(props:Users){
    return(
        <>
        <p>{props.name}, {props.age}</p>
        </>
    );
}
function BasicProps(){
    return (
        <div>
            <h4>Basic Props</h4>
            <Users name = "Prerit" age = {24} />
            <Users name = "Hardik" age = {19} />
        </div>
        
    );
}
export default BasicProps;