import React,{useRef,useState} from 'react'

const Timer1 = () => {
    const[count,setCount]=useState(0);
    const[toggle,setToggle]=useState(true);

    const InputRef=useRef(null);
    const Start=()=>{
        InputRef.count=setInterval(()=>{
            setCount((count)=> count+1);
        },1000);
    }
    const Reset=()=>{
      setCount(0);
      clearInterval(InputRef.count);
    }
  return (
    <>
    <style>
        {`
        .red{
            background-color:tomato;
        }
        .green{
            background-color:limegreen;
        }
        `}
    </style>
    <body className={toggle?"red":"green"}>
    <div>
      <h1>{count}</h1>
      <button onClick={() => {setToggle(!toggle); toggle?Start():Reset();}}>{toggle?"Dark":"Light"}</button>
    </div>
    </body>
    </>
  )
}

export default Timer1