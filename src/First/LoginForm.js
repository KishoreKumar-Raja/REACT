import React, { useState } from 'react'

const LoginForm = () => {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[message,setMessage]=useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();
        setMessage("Loading......");
        if(email==="v" &&password==="1"){
            setTimeout(()=>{
                setMessage("Login Succesful");
            },3000);
        }
        else{
            setTimeout(()=>{
                setMessage("Login Failed")
            },3000);
        }
    }
  return (
    <div>
      <form onSubmit={handleSubmit}> 
        <label>Email:</label>
        <input type='text' placeholder='Enter The Name' onChange={(e)=>setEmail(e.target.value)}></input><br></br>
        <label>Password:</label>
        <input type='Password' placeholder='Enter The Password' onChange={(e)=>setPassword(e.target.value)}></input><br></br>
        <button type='submit'>Submit</button>
        {message&&<p>{message}</p>}
      </form>
    </div>
  )
}

export default LoginForm
