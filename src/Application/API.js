import React, { useState } from 'react'
import axios from 'axios';
const API = () => {
    const [state,setState]=useState([])
    const [input,setInput]=useState("")
    const [update,setUpdate]=useState([])
    const handleGet=()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((result)=>{
            console.log(result);
            setState([...result.data])
        }).catch((error)=>{
            console.log(error);
        })
    }
        const handlePost=()=>{
            axios.post("https://jsonplaceholder.typicode.com/users",{
                name:input,
                email:`${input}@gmail.com`
            }).then((result)=>{
                setState([...state,result.data])
                setInput("");
            }).catch((error)=>{
                console.log(error);
            })
        }
        const handlePut=(id,newvalue)=>{
            axios.put(`https://jsonplaceholder.typicode.com/users/${id}`,{
                name:newvalue,
                email:`${newvalue}@gmail.com`
            }).then((result)=>{
                setUpdate(update.map((item)=>item.id===id?result.data:item));
            }).catch((error)=>{
                console.log(error);
            })
        }
        const rmv=(value)=>{
            setUpdate(update.filter((i)=>i.name!==value.name))
        }
  return (
    <div>
      <button onClick={handleGet}>Get</button>
      <input type='text' placeholder='Enter The Name' value={input} onChange={(e)=>setInput(e.target.value)}></input>
      <button onClick={handlePost}>Post</button>
        <ol>
            {
                state.map((value,key)=>(<li key={key}>{value.name}:{value.email}
                <button onClick={()=>rmv(value)}>Remove</button>
                <input defaultValue={value.name} onChange={(e)=>value.name=e.target.value}></input>
                <button onClick={()=>handlePut(value.id,value.email)}>update</button></li>))
                
            }
        </ol>
    </div>
  )

}

export default API
