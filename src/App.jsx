
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Expertise from "./sections/Expertise";
import About from "./sections/About";
import Exploring from "./sections/Exploring";
import Contact from "./sections/Contact";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Cursor />
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Expertise />
        <About />
        <Exploring />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
