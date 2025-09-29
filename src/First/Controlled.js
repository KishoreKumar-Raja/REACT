import React, {useState} from 'react'

const Controlled = () => {
    const [taggle,setTaggle]=useState(false);
  return (
    <div>
      <button onClick={()=>setTaggle(!taggle)}>{taggle ? "ON":"OFF"}</button>
    </div>
  )
}

export default Controlled
