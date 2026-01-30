import { useLoaderData, useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import { FaArrowAltCircleLeft } from "react-icons/fa"

const Jobs = () => {
   const jobs = useLoaderData ()

  


  return (
    <section className='container bg-blue-300 mx-auto px-2 py-4'>
        <Link to='/'><FaArrowAltCircleLeft/></Link>
            <h1 className='text-center text-5xl font-bold text-white py-2'>Browse Jobs</h1>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-y-2 gap-x-2 py-1 px-2'>
                 {jobs.map((job)=>(
                <div className='bg-gray-400 w-full py-4 px-6 rounded flex flex-col gap-y-2' key={job.id}>
                    <h1>{job.title}</h1>
                    <h2>{job.salary}</h2>
                    <p className="">{job.location}</p>
                    <div className="flex justify-between">
                        <Link to = {`/careers/${job.id}`} className="bg-indigo-800 md:w-fit rounded py-1 px-2 text-white hover:bg-indigo-400 text-center"><p>Read more</p></Link>
    
                    </div>
                    
                     </div>
            ))}
            </div>
           
        </section>
  )
}

const jobloader = async () =>{
    const response = await fetch("http://localhost:3000/careers")
    const data = await response.json()

    return data
}

export {Jobs as default, jobloader}