import React, { useContext } from 'react'
import CounterContext from './CounterContext'

const Increment = () => {
    const {handleIncrement}=useContext(CounterContext);
  return (
    <div>
    <button onClick={handleIncrement}>Submit</button>
    </div>
  )
}

export default Increment
