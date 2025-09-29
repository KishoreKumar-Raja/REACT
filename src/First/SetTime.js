import React from 'react'

const SetTime = () => {
    const handleTop=()=>{
        clearTimeout(time);
        alert('OTP Is Verified');
    }
    const time=setTimeout(()=>{
        alert("OTP Is Experied");
    },5000);
  return (
    <div>
      <input type='Number' placeholder='Enter The OTP'></input>
      <button onClick={handleTop}>Click</button>
    </div>
  )
}

export default SetTime
