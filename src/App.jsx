import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import OpenSource from "./components/OpenSource";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      {/* Header */}
      <Header />

      {/* Main Content */}      
      <main className="pt-20 space-y-24">
        <Hero />
        <Services />
        <Projects />
        <OpenSource /> {/* ✅ Newly added modern Open Source section */}
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
