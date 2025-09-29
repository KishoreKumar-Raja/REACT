import React from 'react'
// import '../First/First.css';
import style from "../First/Second.module.css";
const Condition = () => {
    const Age=19
  return (
    
    <div className={style.container}>
      <h1>{Age>=18?"Eligible":"Not Eligible"}</h1>
    </div>
  )
}

export default Condition



//INLINE - style={{backgroundColor:"red",textAlign:"center",padding:"20px",borderRadius:"20px"}}

// INTERNAL     {/* <>
//       <style>
//         {`
//         .container{
//         background-color:orange;
//         text-align:center;
//         padding:10px;
//         border-radius:10px;
//         }
//         `}
//       </style>
//     <div className='container'></div>' */}
//     </>