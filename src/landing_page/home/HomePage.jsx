import Hero from "./Hero"
import Awards from "./Awards"
import OpenAccount from "../OpenAccount"
import Pricing from "./Pricing"
import Stats from "./Stats"
import Education from"./Education"
import Navbar from "../Navbar"
import Footer from "../Footer"

export default function HomePage(){
    return(
        <>
            {/* <Navbar/> */}
            <Hero/>
            <Awards/>
            <Stats/>
            <Pricing/>
            <Education/>
            <OpenAccount/>
            {/* <Footer/> */}
        </>
    )
}
