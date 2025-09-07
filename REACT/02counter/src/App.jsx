import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 
  let[counter,setValue]=useState(15)

  const addValue=()=>{
    if(counter<20)
  setValue(counter+1);
  setValue((prevCounter)=>prevCounter+1);//usestate-> send with batches
  setValue(counter+1);// all are in a single batch so at a time single function take into action
  setValue(counter+1);
  }

  const removeValue=()=>{
    if(counter>0)
    setValue(counter-1)
  }
  return (
    <>
      <h1>PRATIK HERE!!</h1>
      <h2>counter value:{counter}</h2>
      <button onClick={addValue}>add value</button>
      <br />
      <br />
      <button onClick={removeValue}>remove value</button>
    </>
  )
}

export default App
