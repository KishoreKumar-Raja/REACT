import React, {useRef} from 'react'

const UnControlled = () => {
    const UserRef=useRef(null);
    const PassRef=useRef(null);
    const handlesubmit=()=>{
        alert(`${UserRef.current.value} and ${PassRef.current.value}`)
    }
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <h1>UserName:</h1>
        <input type='text' ref={UserRef}></input>
        <h1>Password:</h1>
        <input type='text' ref={PassRef}></input><br></br>
        <button type='sumbit'>Sumbit</button>
      </form>
    </div>
  )
}

export default UnControlled
