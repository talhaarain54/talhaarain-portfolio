import { NAV } from "./data/content.js";
import useTheme from "./hooks/useTheme.js";
import useScrollSpy from "./hooks/useScrollSpy.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Journey from "./components/Journey.jsx";
import Certificates from "./components/Certificates.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

const IDS = NAV.map((n) => n.id);

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const active = useScrollSpy(IDS);

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
