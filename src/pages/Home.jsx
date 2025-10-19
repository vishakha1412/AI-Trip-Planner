import React from 'react'
import { NavLink } from 'react-router'

export const Home = () => {
  return (
     <>
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold mb-4">Welcome to Trip Planner</h1>
            <h1 className='text-red-500 text-4xl font-extrabold'>Discover Your Next Adventure with AI </h1>
            <p className="text-lg text-gray-600">Plan your next adventure with ease!</p>
            <button className="mt-6 bg-gray-900 text-white px-4 py-2  hover:bg-gray-600 transition duration-200 rounded-2xl p-4">
                <NavLink to="/createtrip" className="text-white">
                    Get Started
                </NavLink>
            </button>
             
            
             
        </div>
     </>
  )
}
