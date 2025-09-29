import React, { useState } from 'react'

const App1 = () => {
    const [input,setInput]=useState("");
    const [update,setUpdate]=useState([]);
    const [edit,setEdit]=useState(null);
    const handleSubmit=(e)=>{
        e.preventDefault();
    // if(input!=""){
    //     setUpdate([...update,input]);
    //     setInput("");
    // }
    if(edit!==null){
        setUpdate(update.map((item)=>(item==edit?input:item)))
        setEdit(null);
    }
    else{
        setUpdate([...update,input])
    }
    setInput("");
    }
    const Remove=(value)=>{
        setUpdate(update.filter((item)=>item!==value))
    }
    const Up=(value)=>{
        setInput(value);
        setEdit(value);
    }
  return (
    <>
    <div>
      <form onSubmit={handleSubmit}>
        <label>UserName:</label>
        <input type='text' value={input} placeholder='Enter The Name' onChange={(e)=>setInput(e.target.value)}></input>
        <button type='submit'>Add</button>
        </form>
            <ol>
                {
                update.map((value,index)=>(
                    <li key={index}>{value} <button onClick={()=>Remove(value)}>Remove</button>
                    <button onClick={()=>Up(value)}>Update</button>
                    </li>)
                )
                }
            </ol>
        
    </div>
    </>
  )
}

export default App1
