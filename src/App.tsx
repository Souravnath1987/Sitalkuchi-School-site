import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Classes } from './components/Classes';
import { Teachers } from './components/Teachers';
import { Gallery } from './components/Gallery';
import { Events } from './components/Events';
import { Noticeboard } from './components/Noticeboard';
import { MeritList } from './components/MeritList';
import { Location } from './components/Location';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-transparent text-charcoal font-sans selection:bg-ink-900/20 selection:text-ink-950">
      <Navbar />

      <main className="w-full overflow-x-clip">
        <Hero />
        <About />
        <Classes />
        <MeritList />
        <Teachers />
        <Gallery />
        <Events />
        <Noticeboard />
        <Location />
      </main>

      <Footer />
    </div>
  );
}
