import Counter from "./state";
import Counter2 from "./functionalState";
import Boolean from "./BooleanState";
import StringState from "./StringState";
import Userfn from "./ObjectState";
import Arrayfn from "./ArrayState";
import ArrayofObject from "./ArrayofObjectState";
import Parent from "./liftingstateup";

function State(){
    return(
        <>
            <Counter />
            <Counter2 />
            <Boolean />
            <StringState />
            <Userfn />
            <Arrayfn />
            <ArrayofObject />
            <Parent />
        </>
    );
}
export default State;