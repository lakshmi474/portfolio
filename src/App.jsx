
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import RevealOnScroll from './components/RevealOnScroll';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <RevealOnScroll><About /></RevealOnScroll>
        <RevealOnScroll><Skills /></RevealOnScroll>
        <RevealOnScroll><Projects /></RevealOnScroll>
        <RevealOnScroll><Achievements /></RevealOnScroll>
        <RevealOnScroll><Contact /></RevealOnScroll>
      </main>
    </div>
  )
}

export default App;
