// import React from 'react'


// export default function Header(){
// return (
// <header className="fixed w-full bg-white/80 backdrop-blur z-30">
// <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
// <div className="font-bold text-xl">AppDost<span className="text-accent ml-1">+</span></div>
// <nav className="hidden md:flex gap-6 text-sm">
// <a href="#services" className="hover:underline">Services</a>
// <a href="#projects" className="hover:underline">Portfolio</a>
// <a href="#about" className="hover:underline">About</a>
// <a href="#contact" className="btn-primary">Contact</a>
// </nav>
// <div className="md:hidden">☰</div>
// </div>
// </header>
// )
// }



import React from "react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-sm z-50">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
          <img
            src="/logo.png"
            alt="AppDost Logo"
            className="w-8 h-8 object-contain"
          />
          <span>AppDost</span>
        </a>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <li>
            <a href="#home" className="hover:text-indigo-600 transition">Home</a>
          </li>
          <li>
            <a href="#services" className="hover:text-indigo-600 transition">Services</a>
          </li>
          <li>
            <a href="#projects" className="hover:text-indigo-600 transition">Projects</a>
          </li>
          <li>
            <a href="#blog" className="hover:text-indigo-600 transition">Blog</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-indigo-600 transition">Contact</a>
          </li>
        </ul>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-full font-semibold shadow-md hover:opacity-90 transition"
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}
