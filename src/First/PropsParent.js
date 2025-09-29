import React from 'react'
import PropsChild from './PropsChild';

const PropsParent = () => {
    const HandleParent=()=>{
        alert(`This is Parent Function`);
    }
    const HandleChild=() =>{
        alert(`This is Child Function`);
    }
  return (
    <div>
        <h1>Parent</h1>
        <button onClick={HandleParent}>Parent button</button>
        <PropsChild greet={HandleChild} name="Neljoe" age="19" mobile="98765">Hi</PropsChild>
    </div>
  )
}

export default PropsParent
