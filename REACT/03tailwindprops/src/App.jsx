import { useState } from 'react'
import React from 'react';
import './App.css'
import Card  from './card'
function App() {
  

  return (
    <>
     <h1 className='bg-amber-200 text-shadow-white p-4 rounded-xl'>TAILWIND TEST</h1>
     <Card username="pratik" title="less'goooo"/> 
     <Card username="saroo" title="hurray!hurry up"/>
    </>
  )
}

export default App
