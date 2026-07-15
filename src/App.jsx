import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-x-hidden">

      <Hero />

      <Stats />

      <About />

      <Experience />

      <Skills />

      <Projects />

      <Contact />

    </div>
  );
}

export default App;