import React, { useState } from 'react'

const Sumbit = () => {
    const[name,setName]=useState("");
    const[password,setPassword]=useState("");
  return (
    <form>
    <div>
        <label htmlFor='Name'>UserName:</label>
        <input type='text' placeholder='Enter The Name' value={Name} onChange={(e)=>setName(e.target.value)}></input><br></br>
        <label htmlFor='Password'>Password:</label>
        <input type='text' placeholder='Enter The Password' value={password} onChange={(e)=>setPassword(e.target.value)}></input>
    </div>
    </form>
  )
}

export default Sumbit
