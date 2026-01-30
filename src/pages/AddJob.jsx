import { useState } from "react"
import { useNavigate } from "react-router-dom"

const AddJob = () => {
    const [title, setTitle] = useState('')
    const [salary, setSalary] = useState('')
    const [loaction, setlocation] = useState('manchester')

    const navigate = useNavigate()

    const handleSumbit = (e)=>{
        e.preventDefault()
        const submit = {title, salary, loaction }

        const addJob = async ()=>{
            const response = await fetch('http://localhost:3000/careers', {
                method:'POST',
                headers:{"Content-Type":"application/json"},
                body: JSON.stringify(submit)
            })

            console.log(submit)
            return response
        }

        addJob().then(()=>{
            navigate('/')
        })

    }
  return (
    <section className='container mx-auto px-3 py-1 bg-transparent'>
        <form onSubmit={handleSumbit} className='flex flex-col items-center gap-y-3'>
            <h1 className='text-6xl font-bold'>Add Job</h1>
           <div><label htmlFor="title">title:</label></div> 
            <div><input type='text' name='title' id='title' placeholder='Job title' value={title} onChange={(e)=>{
                setTitle(e.target.value)
                console.log(e.target.value)
            }}
            className='border-0 p-2 bg-gray-300 rounded outline-0' required/></div>
            <div><label htmlFor="salary">salary</label></div>
             <div><input type='text' 
             name='salary' 
             id='title' placeholder='Salary' 
            className='border-0 p-2 bg-gray-300 rounded outline-0' 
            value={salary}
            onChange={(e)=>{
                setSalary(e.target.value)
            }}
             required/></div>
            <div>
                <select htmlFor="select" 
                value={loaction}  
                className='border-0 p-2 bg-gray-300 rounded outline-0 mt-3' 
                onChange={(e)=>{
                    setlocation(e.target.value)
                    console.log(e.target.value)
                }}>
                <option  value="manchester" id='select'>Manchester</option>
                <option  value="Manchester City" id='select'>Manchester City</option>
                <option  value="Hull City" id='select'>Hull City</option>
                <option value="QPR" id='select'>QPR</option>
            </select>

            </div>
            <div>
                <button className='border-0 outline-0 py-1.5 px-3 rounded bg-blue-700 hover:bg-blue-500 hover:transition delay-500 ease-in-out' type='submit'>submit</button>
            </div>
        </form>
    </section>
  )
}

export default AddJob