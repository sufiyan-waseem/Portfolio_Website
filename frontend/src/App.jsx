// App.jsx
// Root component of the portfolio
// All sections are combined here
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contacts.jsx";
import FadeInSection from "./components/FadeInSection.jsx";
import Footer from "./components/Footer.jsx";
import Experience from "./components/Experience.jsx"




function App() {
  return (
    <div>

      <Navbar />

      <div style={{ paddingTop: "80px" }}>

        <Hero />

        <FadeInSection>
          <About />
        </FadeInSection>

        <FadeInSection>
          <Skills />
        </FadeInSection>

        <FadeInSection>
          <Education />
        </FadeInSection>
        
        <FadeInSection>
          <Experience />
        </FadeInSection>

        <FadeInSection>
          <Projects />
        </FadeInSection>

        <FadeInSection>
          <Contact />
        </FadeInSection>
        <FadeInSection>
          <Footer />
        </FadeInSection>

      </div>

    </div>
  );
}

export default App;
