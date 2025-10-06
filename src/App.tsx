import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import WeddingParty from './components/WeddingParty';
import Program from './components/Program';
import Gallery from './components/Gallery';
import Location from './components/Location';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <WeddingParty />
      <Program />
      <Gallery />
      <Location />
      <RSVP />
      <Footer />
    </div>
  );
}

export default App;
