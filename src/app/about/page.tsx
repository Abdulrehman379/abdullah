'use client'

import React from 'react'
import Image from 'next/image'

const About = () => {
  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center">
      <Image
        src="/bhatti.jpg"
        alt="Bhatti Image"
        width={300}
        height={300}
        className="rounded-xl shadow-md mb-6"
      />
      <h2 className="text-4xl font-bold text-blue-600 mb-4">About Us</h2>
      <p className="text-lg text-gray-700">We are passionate developers working on modern web applications with clean UI.</p>
    </div>
  )
}

export default About
