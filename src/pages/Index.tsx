import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ImpactHighlights from "@/components/ImpactHighlights";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import CurrentlyExploring from "@/components/CurrentlyExploring";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <Hero />
    <About />
    <ImpactHighlights />
    <Skills />
    <Projects />
    <Experience />
    <CurrentlyExploring />
    <Contact />
    <Footer />
  </div>
);

export default Index;
