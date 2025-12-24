import React from 'react'
import { userAuth } from '../../context/authContext';

export default function TextMessages() {
  
    const{message}=userAuth()
    // console.log("..........mesages in Text messages com",message.map((item)=><h1>{item.text}</h1>))
  
  return (
    <div className='mt-20'>
      {message.map((item)=>(
        <h1>{item.text}</h1>
      ))}
    </div>
  )
}
