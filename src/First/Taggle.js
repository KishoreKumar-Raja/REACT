import React, {useState} from 'react'
import LifeCycle from './LifeCycle'
import LifeCycComponent from './LifeCycComponent';

const Taggle = () => {
        const [taggle,setTaggle]=useState(false);
  return (
    <div>
      <button onClick={()=>setTaggle(!taggle)}>{taggle ? "show":"Hide"}</button>
      {taggle && <LifeCycComponent/>}
    </div>
  )
}

export default Taggle
