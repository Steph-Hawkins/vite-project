import { Link } from "react-router-dom"

const Joblistings = ({jobs, title}) => {
    const cutjob = jobs.slice(0,4)
  return (
   
    <section className='container bg-blue-300 mx-auto px-2 py-4'>
        <h1 className='text-center text-5xl font-bold text-white py-2'>{title}</h1>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-y-2 gap-x-2 py-1 px-2'>
             {cutjob.map((job)=>(
            <div className='bg-gray-400 w-full py-4 px-6 rounded flex flex-col gap-y-2' key={job.id}>
                <h1>{job.title}</h1>
                <h2>{job.salary}</h2>
                <h3>{job.location}</h3>
                <Link to = {`/careers/${job.id}`} className="bg-indigo-800 md:w-fit rounded py-1 px-2 text-white hover:bg-indigo-400 text-center"><p>Read more</p></Link>
                 </div>
        ))}
        </div>
       
    </section>
  )
}

export default Joblistings