// layouts
import Mainlayout from "./layouts/Mainlayout";

// pages
import Homepage from "./pages/Homepage";
import Jobs, { jobloader } from "./pages/Jobs";
import Jobinfo, { jobsInfoloader } from "./pages/Jobinfo";
import AddJob from "./pages/AddJob";

import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
  createRoutesFromElements,
} from "react-router-dom";



function App() {

const router = createBrowserRouter (
  createRoutesFromElements (

    <Route path="/" element={<Mainlayout/>}>
      <Route index element={<Homepage/>}/>
      <Route path="/careers" element={<Jobs/>} loader={jobloader}/>
      <Route path="/careers/:id" element ={<Jobinfo/>} loader={jobsInfoloader}/>
      <Route path="/addjob" element ={<AddJob/>}/>
    </Route>

  )
)

  return(
    <div><RouterProvider router={router}/></div>
  )
}

export default App
