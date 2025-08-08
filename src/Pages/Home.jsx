import React, { useEffect } from 'react'
import { userAuth } from '../../context/authContext'



export default function Home() {
  const {checkAuth,authUser,isCheckAut}=userAuth()

   useEffect(()=>{
    try {

      checkAuth();

      
    } catch (error) {
      console.log("error in the app.jsx authetication",error)
      
    }
   },[])

   console.log("the auth user is ",authUser)
 


  return (
    <div>
      <h1>Home </h1>
    </div>
  )
}
