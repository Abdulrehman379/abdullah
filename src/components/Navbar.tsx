import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex justify-around p-4 bg-red-600 text-xl font-semibold'>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>    
    </div>
  )
}

export default Navbar