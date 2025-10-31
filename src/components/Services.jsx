// import React from 'react'
// import { services } from '../data/siteData'


// export default function Services(){
// return (
// <section id="services" className="py-12">
// <div className="max-w-6xl mx-auto px-6">
// <h2 className="text-2xl font-bold">Our Services</h2>
// <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
// {services.map(s => (
// <div key={s.id} className="p-6 border rounded-lg shadow-sm bg-white">
// <h3 className="font-semibold">{s.title}</h3>
// <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
// </div>
// ))}
// </div>
// </div>
// </section>
// )
// }

import React from "react";

export default function Services() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "Modern and responsive websites built with React, Tailwind, and Node.js for performance and scalability.",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: "📱",
      title: "Mobile App Development",
      description:
        "Custom Android and iOS applications designed for seamless user experiences and robust functionality.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "User-centric design solutions focusing on clarity, accessibility, and modern aesthetic appeal.",
      color: "from-cyan-500 to-blue-400",
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description:
        "Scalable cloud architecture and deployment on AWS, Azure, or GCP ensuring reliability and security.",
      color: "from-green-500 to-emerald-400",
    },
    {
      icon: "🧠",
      title: "AI & Automation",
      description:
        "Integrating artificial intelligence and workflow automation to enhance productivity and insights.",
      color: "from-orange-500 to-yellow-400",
    },
    {
      icon: "🔒",
      title: "Cybersecurity",
      description:
        "Protecting digital infrastructure with penetration testing, secure coding, and risk assessment services.",
      color: "from-red-500 to-pink-500",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Services</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We provide end-to-end IT solutions to help businesses innovate, grow, and succeed.
        </p>

        {/* Grid of Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 shadow-md bg-gradient-to-br ${service.color} text-white transform hover:scale-105 transition-all duration-300`}
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-base opacity-90">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
