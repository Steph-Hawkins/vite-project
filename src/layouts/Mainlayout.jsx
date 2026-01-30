import { Outlet } from "react-router-dom"
import Navbar from "../component/Navbar"

const Mainlayout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}

export default Mainlayout