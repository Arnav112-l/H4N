import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sponsors from './components/Sponsors';
import SystemStats from './components/SystemStats';
import About from './components/About';
import Tracks from './components/Tracks';
import Prizes from './components/Prizes';
import Timeline from './components/Timeline';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import SocialSidebar from './components/SocialSidebar';
import Scene3D from './components/Scene3D';

function App() {
  return (
    <>
      <Scene3D />
      <div className="scanline-overlay"></div>
      
      <div className="app-container">
        <Navbar />
        <Hero />
        <Sponsors />
        <SystemStats />
        <About />
        <Tracks />
        <Prizes />
        <Timeline />
        <FAQ />
        <Footer />
        <SocialSidebar />
      </div>
    </>
  );
}

export default App;
