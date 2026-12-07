import BasicProps from "./BasicProps.tsx";
import PropsDestructuring from "./PropsDestructing.tsx";
import ObjectProps from "./ObjectProps.tsx";
import FunctionProp from "./FunctionProps.tsx";
import ArrayProps from "./ArrayProps.tsx";
import Child from "./ChildrenProps.tsx"

function PropsPage() {
  return (
    <>
      <BasicProps />
      <PropsDestructuring />
      <ObjectProps />
      <FunctionProp />
      <ArrayProps />
      <Child />
    </>
  );
}

export default PropsPage;