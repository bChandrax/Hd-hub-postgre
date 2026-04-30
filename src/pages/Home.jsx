import NavBar from "../components/NavBar"
import Hero from "../components/Hero"
import TrendingNow from "../components/TrendingNow"

export default function Home() {
    return(
        <>
            <NavBar />
            <Hero />
            <TrendingNow />
            <Footer/>
        </>
    )
}