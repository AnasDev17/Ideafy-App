import React from 'react'
import { Link } from 'react-router'

function Header() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold tracking-tight">PitchCraft</h1>
        <button className="px-5 py-2 border border-gray-800 rounded-lg font-medium hover:bg-gray-900 hover:text-white transition-all">
        <Link to={'/SignUp'}>Register</Link> 
        </button>
      </nav>
  )
}

export default Header