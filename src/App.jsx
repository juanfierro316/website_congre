import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import RecentMessages from './sections/RecentMessages'
import CurrentSeries from './sections/CurrentSeries'
import PreviousSeries from './sections/PreviousSeries'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen bg-bg-main">
            <Navbar />
            <HeroSection />
            <RecentMessages />
            <CurrentSeries />
            <PreviousSeries />
            <Footer />
        </div>
    )
}

export default App
