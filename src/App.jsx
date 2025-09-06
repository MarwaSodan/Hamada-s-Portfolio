import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Journey from "./components/Journey";
import Services from "./components/Services";
import SkillsTools from "./components/SkillsTools.jsx";
import Experience from "./components/Experience.jsx";


function App() {
  return (
    <div className="bg-[#0d0c1d] min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Journey />
      <Services />
      <SkillsTools />
      <Experience />
    </div>
  );
}

export default App;
