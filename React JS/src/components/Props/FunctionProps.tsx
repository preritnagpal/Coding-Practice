type User = {
    onclick: () => void;
}
function Child({onclick}:User){
    return(
        <button onClick = {onclick}>
            Click Me
        </button>
    );
}
function FunctionProp(){
    const handleClick = () => console.log("Button Clicked");
    return(
        <>
            <h4>Function Props</h4>
            <Child onclick = {handleClick} />
        </>
    );
}
export default FunctionProp;