import React ,{useState}from 'react'

const Hooks = () => {
    const[state,setstate]=useState(false);
    const handleIncrement=()=>{
        setstate(state+1);
    }
    const handleDecrement=()=>{
      setstate(state-1);
    }
  return (
    <div>
      <button onClick={()=>setstate((!state)?"on":"off")}>{state}</button>
    </div>
  )
}

export default Hooks
