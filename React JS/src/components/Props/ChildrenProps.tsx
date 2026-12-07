import type {ReactNode} from "react";

interface childrenProp{
    children:ReactNode;
}
function Child({children}:childrenProp){
    return(
        <>
        {children}
        </>
    );
}
function childrenProp(){
    return(
        <Child>
            <h4>Children Props</h4>
            <p>Prerit Nagpal</p>
            <p>Learning React</p>
        </Child>
    );
}
export default childrenProp;