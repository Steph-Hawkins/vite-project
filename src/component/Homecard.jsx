import { Link } from 'react-router-dom'
import Card from './Card'

const Homecard = () => {
  return (
    <section className='container mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-3 mx-auto p-2'>
        <Card>
            <h1>For Developer</h1>
            <p>Browse our React jobs and your career today</p>
            <Link to ='/careers'className='text-white text-center py-1 px-2 bg-black rounded md:w-fit hover:bg-gray-500'><p>Browse</p></Link>
        </Card>
        <Card bg='bg-blue-300'>
            <h1>For Employer</h1>
            <p>List Your job to find the perfect developer for the role</p>
            <Link to = "/addjob"className='text-white text-center py-1 px-2 bg-indigo-600 rounded md:w-fit hover:bg-indigo-400'><p>Add job</p></Link>
        </Card>
    </section>
  )
}

export default Homecard