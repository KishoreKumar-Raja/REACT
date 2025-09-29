import React, { useState } from 'react'

const LoginPage = () => {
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
    <div style={{color:"orange",backgroundColor:"red",margin:"20px",padding:"50px"}}>
      <center>
      <h1>Login Page</h1>
      <form onSubmit={handleSubmit}> 
        <label>Email:</label>
        <input type='text' placeholder='Enter The Name' onChange={(e)=>setEmail(e.target.value)}></input><br></br>
        <label>Password:</label>
        <input type='Password' placeholder='Enter The Password' onChange={(e)=>setPassword(e.target.value)}></input><br></br>
        <button type='submit'>Submit</button>
        {message&&<p>{message}</p>}
        <a href='/RegisterNew'>Registration Page</a>
      </form>
      </center>
    </div>
  )
}

export default LoginPage
