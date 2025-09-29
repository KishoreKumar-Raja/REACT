import React, { use, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const RegisterNew = () => {
    const navigate=useNavigate();
    const[password,setPassword]=useState("");
    const[email,setEmail]=useState("");
    const[emailerror,setEmailerror]=useState("");
    const[passerror,setPasserror]=useState("");
    const[message,setMessage]=useState("");
    const emailcheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;
    const handleSubmit=(e)=>{
         e.preventDefault();
         setMessage("");
         setEmailerror("");
         setPasserror("");
         if((!email)&&(!password)){
            setMessage("Form id is Empty...");
         }
         else if(emailcheck.test(email)){
            setEmailerror("Email Must Be Valid");
         }
         else if(password.length>6){
            setPasserror("Must Be 6 Character");
         }
         else{
            alert(`Register Succesfully:${email} and ${password}`);
         }
    } 
    const handleNavigation=()=>{
      navigate("/LoginPage");
    }
    
  return (
    <div style={{color:"red", backgroundColor:"orange",margin:"20px",padding:"50px"}}> 
      <form onSubmit={handleSubmit}>
        <center>
            <h1 >Registration Form</h1>
        <label>UserName:</label>
         {emailerror && <p style={{color:"red"}}>{emailerror}</p>}
        <input type='text' onChange={(e)=>setEmail(e.target.value)}></input><br/>
        <label>Password:</label>
         {passerror && <p style={{color:"red"}}></p>}
        <input type='password' onChange={(e)=>setPassword(e.target.value)}></input><br/>
        <button type='submit'>submit</button>
        <button onClick={handleNavigation}>Login Page</button>
        </center>
      </form>
    </div>
  )
}

export default RegisterNew
