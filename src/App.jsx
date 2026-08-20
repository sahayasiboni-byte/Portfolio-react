import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Qualification from "./components/Qualification";
import Projects from "./components/Projects";
import Hobbies from "./components/Hobbies";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import { s, style } from "framer-motion/client";
import "./App.css"


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Qualification />
      <Projects />
      <Hobbies />
      <Contact/>
      <Footer />
    </>
  );
}

export default App;