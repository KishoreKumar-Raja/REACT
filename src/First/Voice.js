import React from 'react'

const Voice = () => {
    const text="Hello World";
    const Speak=()=>{
        const Voice=new SpeechSynthesisUtterance(text);
        speechSynthesis.speak(Voice);
    }
  return (
    <div>
      <button onClick={Speak}>Speak</button>
    </div>
  )
}

export default Voice
