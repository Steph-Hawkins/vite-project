import Hero from "../component/Hero"
import Homecard from "../component/Homecard"
import Browsejob from "../component/Browsejob"
import Viewall from "../component/Viewall"

const Homepage = () => {
  return (
    <div>
        <Hero/>
        <Homecard/>
        <Browsejob/>
        <Viewall/>
    </div>
  )
}

export default Homepage