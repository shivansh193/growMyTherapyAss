import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FulfillingLife from "./components/FulfillingLife";
import Specialties from "./components/Specialties";
import NotAlone from "./components/NotAlone";
import About from "./components/About";
import FAQ from "./components/FAQ";
import ProfessionalBackground from "./components/ProfessionalBackground";
import Office from "./components/Office";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-secondary select-none">
      <Navbar />
      <Hero />
      <Reveal><FulfillingLife /></Reveal>
      <Reveal><Specialties /></Reveal>
      <Reveal><NotAlone /></Reveal>
      <Reveal><About /></Reveal>
      <Reveal><FAQ /></Reveal>
      <Reveal><ProfessionalBackground /></Reveal>
      <Reveal><Office /></Reveal>
      <Reveal><CTA /></Reveal>
      <Footer />
    </main>
  );
}
