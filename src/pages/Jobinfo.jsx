import { useLoaderData, useNavigate, useParams } from "react-router-dom"
import { FaCat } from "react-icons/fa6";

const Jobinfo = () => {
    const {id} = useParams();
    const job = useLoaderData();
    const navigate = useNavigate()

     const handleDelete = ()=>{
             const deleteJobs = async ()=>{
               const response = await fetch(`http://localhost:3000/careers/${id}`, {
                 method:"DELETE"
               })
       
               return response
             }
       
             deleteJobs().then(()=>{
              const confirm = window.confirm('Are you sure you want to delete this jobs?')
              if (confirm){
                navigate('/')
              }
             })
           }
    
  return (
    <section className="container bg-blue-300">
        <div className="flex flex-col gap-y-10 p-2">
        <div className="bg-blue-900 py-1.5 px-3 md:w-fit rounded shadow-lg shadow-blue-400/50" >
        <h1>{job.title}</h1>
        <h2>{job.salary}</h2>
        <h3>{job.location}</h3>
        <div><FaCat/></div>
        </div>
        
        <div className="bg-blue-400 py-1.5 px-3 md:w-fit rounded shadow-lg shadow-blue-400/50">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque dolorem nulla consectetur possimus! Architecto nihil iure excepturi consequatur assumenda, provident molestias voluptate culpa deleniti rem perspiciatis nulla sapiente odio sed?
        Ipsam provident debitis suscipit earum quae dolorum a, numquam possimus iste laudantium aut odit sit exercitationem dolor non aliquid distinctio, aperiam voluptatem ut sequi, dolore error. Nostrum repudiandae incidunt aliquid.
        Ipsum iure culpa quas facilis velit vero repellendus qui! Quo accusantium maxime voluptate deleniti aspernatur qui adipisci eum atque dolores odit, fugit vel fuga consequatur ipsam cumque ducimus excepturi rem!
        Aut expedita quibusdam ab atque soluta ducimus sequi quisquam, esse voluptatibus provident laudantium ratione distinctio, quod officia consequuntur tempora voluptates officiis explicabo itaque quis. Voluptates praesentium repellendus reiciendis earum cum.</p>
        </div>
        <div className="bg-blue-400 py-1.5 px-3 md:w-fit rounded shadow-lg shadow-blue-400/50">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque dolorem nulla consectetur possimus! Architecto nihil iure excepturi consequatur assumenda, provident molestias voluptate culpa deleniti rem perspiciatis nulla sapiente odio sed?
        Ipsam provident debitis suscipit earum quae dolorum a, numquam possimus iste laudantium aut odit sit exercitationem dolor non aliquid distinctio, aperiam voluptatem ut sequi, dolore error. Nostrum repudiandae incidunt aliquid.
        Ipsum iure culpa quas facilis velit vero repellendus qui! Quo accusantium maxime voluptate deleniti aspernatur qui adipisci eum atque dolores odit, fugit vel fuga consequatur ipsam cumque ducimus excepturi rem!
        Aut expedita quibusdam ab atque soluta ducimus sequi quisquam, esse voluptatibus provident laudantium ratione distinctio, quod officia consequuntur tempora voluptates officiis explicabo itaque quis. Voluptates praesentium repellendus reiciendis earum cum.</p>
        </div>
        <div className="bg-blue-400 py-1.5 px-3 md:w-fit rounded shadow-lg shadow-blue-400/50">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque dolorem nulla consectetur possimus! Architecto nihil iure excepturi consequatur assumenda, provident molestias voluptate culpa deleniti rem perspiciatis nulla sapiente odio sed?
        Ipsam provident debitis suscipit earum quae dolorum a, numquam possimus iste laudantium aut odit sit exercitationem dolor non aliquid distinctio, aperiam voluptatem ut sequi, dolore error. Nostrum repudiandae incidunt aliquid.
        Ipsum iure culpa quas facilis velit vero repellendus qui! Quo accusantium maxime voluptate deleniti aspernatur qui adipisci eum atque dolores odit, fugit vel fuga consequatur ipsam cumque ducimus excepturi rem!
        Aut expedita quibusdam ab atque soluta ducimus sequi quisquam, esse voluptatibus provident laudantium ratione distinctio, quod officia consequuntur tempora voluptates officiis explicabo itaque quis. Voluptates praesentium repellendus reiciendis earum cum.</p>
        </div>
        <button onClick={handleDelete} className="bg-red-800 md:w-fit rounded py-1 px-2 text-white hover:bg-indigo-400 text-center" >Delete</button>
        </div> 
    </section>
  )
}

const jobsInfoloader = async ({params}) =>{
    const {id} = params

    const response = await fetch (`http://localhost:3000/careers/${id}`)
    const data = await response.json()

    return data
}

export {Jobinfo as default, jobsInfoloader}