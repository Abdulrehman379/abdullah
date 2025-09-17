'use client'

import React from 'react'
import Image from 'next/image'

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center">
      <Image
        src="/home.jpg"
        alt="Home Image"
        width={300}
        height={300}
        className="rounded-full shadow-md mb-6"
      />
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Home Page</h1>
      <p className="text-lg text-gray-700">Welcome to our beautiful home page built with Next.js 15 and Tailwind CSS.</p>
    </div>
  )
}

export default Home
