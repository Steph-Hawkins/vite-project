import { NavLink } from "react-router-dom"

const Navbar = () => {
    const link = ({isActive}) => isActive ? "bg-black rounded hover:bg-blue-600 py-1.5 px-3" : "rounded hover:bg-blue-600 py-1.5 px-3"
  return (
   
        <nav className="text-white bg-indigo-600 py-2 px-4 container mx-auto flex items-center justify-between border-b">
            <h1 className="text-2xl font-bold">Jobs</h1>
            <ul className="flex gap-x-4 transition-all ease-in-out delay-500">
            <NavLink className={link} to="/"><li>Home</li></NavLink>
            <NavLink className ={link}to="/careers"><li>Jobs</li></NavLink>
            <NavLink className={link} to="/addjob"><li>Add Job</li></NavLink>
            </ul>
        </nav>
  )
}

export default Navbar