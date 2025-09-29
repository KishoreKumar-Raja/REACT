import React, { useEffect, useState } from 'react'

const LifeCycComponent = () => {
    const [count,setCount]=useState(0);
    useEffect(() => {
        console.log("Initialized Successfull");
    }, [])


    useEffect(() => {
        if(count>0){
            console.log("Value Updated Sucessfully",count)
        }
    }, [count])
    

    useEffect(() => {
      return () => {
        console.log("Removed Sucessfully");
      }
    }, [])
    
    
    
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
    </div>
  )
}

export default LifeCycComponent
