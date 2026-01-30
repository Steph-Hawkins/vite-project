import { useState, useEffect } from "react"
import Joblistings from "./Joblistings"

const Browsejob = () => {
  const [jobs, setJobs] = useState(null)
  const [isloading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

useEffect(()=>{
const fetchJob = async()=>{
  const response = await fetch ('http://localhost:3000/careers')
  if (!response.ok){
    throw new Error('Error fetching data')
  }
  const data = await response.json()

  console.log(data)
  
  return data

}

fetchJob()
.then((data)=>{
  setJobs(data)
  setIsLoading(false)
  setError(null)
})
.catch((err)=>{
  setIsLoading(false)
  setError(err.message)
})

},[])

  return (
    <>
    {jobs && <Joblistings jobs={jobs} title='Browse Job'/>}
    {isloading && <p>loading...</p>}
    {error && <p>{error}</p>}
    </>
    
  )
}

export default Browsejob