"use client"
import React from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from 'next/navigation'

const dashboard = () => {
    const { data: session } = useSession()
         if(!session) {
        const router = useRouter()
        router.push("/login")
      }
  return (
    <div className='bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen p-10'>
      <h1 className='text-4xl font-bold text-center mt-10 text-white'>Welcome to your Dashboard</h1>
      
      <div className='max-w-2xl mx-auto mt-16 bg-gray-800 rounded-lg shadow-lg p-8'>
        {/* Name Field */}
        <div className='mb-8'>
          <label className='block text-white font-semibold mb-3'>Name</label>
          <img 
            src='https://via.placeholder.com/400x80?text=Name+Field' 
            alt='Name' 
            className='w-full h-20 object-cover rounded border border-gray-600'
          />
        </div>

        {/* Email Field */}
        <div className='mb-8'>
          <label className='block text-white font-semibold mb-3'>Email</label>
          <img 
            src='https://via.placeholder.com/400x80?text=Email+Field' 
            alt='Email' 
            className='w-full h-20 object-cover rounded border border-gray-600'
          />
        </div>

        {/* Username Field */}
        <div className='mb-8'>
          <label className='block text-white font-semibold mb-3'>Username</label>
          <img 
            src='https://via.placeholder.com/400x80?text=Username+Field' 
            alt='Username' 
            className='w-full h-20 object-cover rounded border border-gray-600'
          />
        </div>

        {/* Profile Picture */}
        <div className='mb-8'>
          <label className='block text-white font-semibold mb-3'>Profile Picture</label>
          <img 
            src='https://via.placeholder.com/400x200?text=Profile+Picture' 
            alt='Profile Picture' 
            className='w-full h-40 object-cover rounded border border-gray-600'
          />
        </div>

        {/* Cover Picture */}
        <div className='mb-8'>
          <label className='block text-white font-semibold mb-3'>Cover Picture</label>
          <img 
            src='https://via.placeholder.com/400x200?text=Cover+Picture' 
            alt='Cover Picture' 
            className='w-full h-40 object-cover rounded border border-gray-600'
          />
        </div>

        {/* Razorpay Credentials */}
        <div className='mb-8'>
          <label className='block text-white font-semibold mb-3'>Razorpay Credentials</label>
          <img 
            src='https://via.placeholder.com/400x80?text=Razorpay+Credentials' 
            alt='Razorpay Credentials' 
            className='w-full h-20 object-cover rounded border border-gray-600'
          />
        </div>

        {/* Save Button */}
        <button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded'>
          Save
        </button>
      </div>
    </div>
  )
}

export default dashboard
