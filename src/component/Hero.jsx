import React from 'react'

const Hero = () => {
    const heroHead = 'Become a React Dev'
    const heroPara = "Find the react job fits your skill set"
  return (
    <section className='text-white flex flex-col gap-y-2 items-center container mx-auto bg-indigo-600 py-20'>
        <div className='text-6xl font-bold'>{heroHead}</div>
        <div className='text-lg'>{heroPara}</div>
    </section>
  )
}

export default Hero