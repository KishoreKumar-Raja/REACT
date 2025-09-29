import React, {useRef, useState} from 'react'

const Form = () => {
    const [user,setUser]=useState("");
    const [error,setError]=useState("");
     const handlesumbit=(e)=>{
        e.preventDefault();
        if((user)){ 
          console.log("user is required");
        }
    else{setError("");
      console.log(user);
    }
  }  
  return (
    <div>
        <form onSubmit={handlesumbit}>
      <label>UserName:</label>
      <input type='text' placeholder='Enter The Name:' value={user} onChange={(e)=>setUser(e.target.value)}></input>
      {error && <p style={{color:"red"}}>{error}</p>}
      <button type='submit'>submit</button>
      </form>
    </div>
  )
}

export default Form
