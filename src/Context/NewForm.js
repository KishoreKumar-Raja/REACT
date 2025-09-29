import React from 'react'
import UseInput from './UseInput';

const NewForm = () => {
  const user=UseInput("")
  const pass=UseInput("")
    const handleSubmit=()=>{
        alert(`Register Sucessfully`);
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>UserName:</label>
        <input type='text' placeholder='Enter The Name' value={user.data} onChange={user.handleChange}/>
        <label>Password:</label>
        <input type='Password' placeholder='Enter The Password' value={pass.data} onChange={pass.handleChange}/>
        <button type='submit'>Submit</button>
      </form>
      <button onClick={()=>{user.Reset();pass.Reset()}}>Reset</button>
    </div>
  )
}

export default NewForm
