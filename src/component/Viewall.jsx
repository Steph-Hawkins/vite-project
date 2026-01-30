import React from 'react'
import { Link } from 'react-router-dom'

const Viewall = () => {
    
  return (
    <section className='container mx-auto mt-3 py-8 flex justify-center items-center'>
        <div className='rounded bg-black text-white py-1.5 px-30 hover:bg-gray-800 md:w-fit'>
            <Link to='/careers'>View All Jobs</Link>
        </div>
    </section>
  )
}

export default Viewall