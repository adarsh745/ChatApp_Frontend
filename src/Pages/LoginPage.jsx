import React, { useState } from 'react'
import { userAuth } from '../../context/authContext'
import toast from 'react-hot-toast'

export default function LoginPage() {

  const{loginUser , isLogin}=userAuth()

  const [loginData ,setLoginData]=useState(
    {
      email:"",
      password:""
    }
  )
  console.log("................login status at", isLogin)

    const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission (page reload)
    console.log('Submitting form data:', loginData);

    const validate =validation()
    if(validate===true)
    {
          await loginUser(loginData); // Call your signup function

    }
    
  };

  function validation()
  {
        if(!loginData.email.trim()) return toast.error("Email is Required")

          if(!loginData.password.trim()) return toast.error("Password is Required")
          return true


  }
  // if(isLogin===true)
  // {
  //   return toast.success("Login succefull")
  // }
  return (    
  <>
  <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 mt-10">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Login in to your account</h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  onChange={(e)=>setLoginData({...loginData,email:e.target.value})}
                  required
                  autoComplete="email"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                  Password
                </label>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="text"
                  onChange={(e)=>setLoginData({...loginData,password:e.target.value})}
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Login in
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{' '}
            <a href="/signup" className="font-semibold text-indigo-400 hover:text-indigo-300">
              I don't have an account
            </a>
          </p>
        </div>
      </div>
    </>


      
    
  )
}
