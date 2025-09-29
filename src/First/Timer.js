import React, { useRef, useState } from 'react'

const Timer = () => {
    const [second,setSecond]=useState(0);
    const [minute,setMinute]=useState(0);
    const InputRef=useRef(null);
    const Start=()=>{
        InputRef.current=setInterval(()=>{
            setSecond((current)=> current+1);
        },1000);
    }
    const Stop=()=>{
        clearInterval(InputRef.current);
    }
    const Reset=()=>{
        setSecond(0);
    }
  return (
    <div>
        <p>{second}</p><br></br>
      <button onClick={Start}>Start</button><br></br>
      <button onClick={Stop}>Stop</button><br></br>
      <button onClick={Reset}>Reset</button><br></br>
    </div>
  )
}

export default Timer
