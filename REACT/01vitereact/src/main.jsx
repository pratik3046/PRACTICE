import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import React from 'react'
function MyApp(){
  return(
    <div>

      <h1> custom app | chai aur code </h1>
    </div>
  )
}

// const reactElement ={
//     type:'a',
//     props:{
//         href:'https://google.com',
//         target:'_blank'
//            },
//     children:'click me to visit google'
// }

const Therelement='here we goooo!!'
const reactElement=React.createElement(
  'a',
  {href:'https://google.com',target:'_blank'},
   'click me to visit google',
   Therelement
)

const Anotherelement=(
  <a href="https://google.com" target='_blank'>visit google</a>
)
createRoot(document.getElementById('root')).render(
 
 reactElement
)
