import React, {useState} from 'react'
import CounterContext from './CounterContext';
import Display from './Display';
import Person from './Person';
import Increment from './Increment';
import Theme from './Theme';

const Provider = () => {
    const [count,setCount]=useState(0);
    const [color,setColor]=useState(false);
    const [theme,SetTheme]=useState("light")
    const personname="Leo";
    const handleIncrement=()=>{
        setCount(count+1);
    }
    const handleColorChange=()=>{
        setColor(prev=>!prev);
    }
    const toggleTheme=()=>{
        SetTheme(prev=>(prev === "light" ? "dark" : "light"));
    }
  return (
    <CounterContext.Provider value={{count,handleIncrement,personname,color,handleColorChange,theme,toggleTheme}}>
        <body style={{
            backgroundColor: theme === "light" ? "white" : "red",
            color: theme === "light" ? "orange" : "white", 
        }}>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleColorChange}>Change Color</button>
            <button onClick={toggleTheme}>Toggle Theme</button>
    <Display/>
    <Person/>
    <Increment/>
    <Theme/>
    </body>
    </CounterContext.Provider>
  )
}

export default Provider
