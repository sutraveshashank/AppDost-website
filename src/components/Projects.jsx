// import React from 'react'
// import { projects } from '../data/siteData'


// export default function Projects(){
// return (
// <section id="projects" className="py-12 bg-slate-50">
// <div className="max-w-6xl mx-auto px-6">
// <h2 className="text-2xl font-bold">Featured Projects</h2>
// <div className="mt-6 grid gap-6 sm:grid-cols-2">
// {projects.map(p => (
// <article key={p.id} className="p-6 bg-white rounded-lg border">
// <h3 className="font-semibold">{p.title}</h3>
// <p className="mt-2 text-sm text-slate-600">{p.desc}</p>
// <div className="mt-3 text-xs flex gap-2">{p.tags.map(t => <span key={t} className="px-2 py-1 border rounded">{t}</span>)}</div>
// </article>
// ))}
// </div>
// </div>
// </section>
// )
// }


// import React from "react";

// export default function Projects() {
//   const projects = [
//     {
//       title: "DeepFake Detection",
//       emoji: "🤖",
//       tags: ["AI/ML", "Jupyter"],
//       description:
//         "Advanced deep learning model for detecting manipulated media using computer vision and neural networks.",
//       link: "https://github.com/priyesranjan/DeepFake",
//       color: "from-indigo-500 to-purple-500",
//     },
//     {
//       title: "NooBot",
//       emoji: "🐍",
//       tags: ["Python", "Automation"],
//       description:
//         "Smart automation bot built with Python for task scheduling, data processing, and intelligent workflow automation.",
//       link: "https://github.com/priyesranjan/NooBot",
//       color: "from-green-500 to-emerald-400",
//     },
//     {
//       title: "EduTools",
//       emoji: "📚",
//       tags: ["HTML/CSS", "Education"],
//       description:
//         "Collection of educational tools and utilities for students and teachers. Interactive learning resources and study aids.",
//       link: "https://github.com/priyesranjan/edutools",
//       color: "from-pink-500 to-rose-400",
//     },
//     {
//       title: "DialogFlow Chatbot",
//       emoji: "💬",
//       tags: ["DialogFlow", "NLP"],
//       description:
//         "Intelligent chatbot using Google's DialogFlow ES for natural language processing and automated customer support.",
//       link: "https://github.com/priyesranjan/chatbot",
//       color: "from-fuchsia-500 to-cyan-400",
//     },
//   ];

//   return (
//     <section id="projects" className="py-20 bg-gradient-to-br from-white via-indigo-50 to-purple-50">
//       <div className="container mx-auto px-6 text-center">
//         <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
//           Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Projects</span>
//         </h2>
//         <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
//           A glimpse into some of the impactful and innovative solutions we've crafted.
//         </p>

//         {/* Project Cards Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
//           {projects.map((project, index) => (
//             <div
//               key={index}
//               className={`group relative bg-gradient-to-br ${project.color} text-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}
//             >
//               <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-20 transition duration-300"></div>
//               <div className="p-8 flex flex-col justify-between h-full">
//                 <div>
//                   <div className="text-5xl mb-4">{project.emoji}</div>
//                   <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
//                   <p className="text-sm text-white/90 mb-4">{project.description}</p>
//                   <div className="flex flex-wrap gap-2 justify-center">
//                     {project.tags.map((tag, i) => (
//                       <span
//                         key={i}
//                         className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
//                       >
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//                 <a
//                   href={project.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="mt-6 inline-block bg-white text-indigo-600 font-semibold px-5 py-2 rounded-full shadow-md hover:bg-gray-100 transition"
//                 >
//                   View Project →
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import React from "react";

export default function Projects() {
  const projects = [
    {
      icon: "🏫",
      title: "BEU Matev – Bihar Engineering University",
      description:
        "A complete university management CRM system built for Bihar Engineering University to manage student data, courses, and results efficiently.",
      tech: ["React", "Node.js", "MongoDB"],
      color: "from-indigo-500 to-blue-500",
      link: "#",
    },
    {
      icon: "💡",
      title: "DevSkillQuest",
      description:
        "A skill development and coding assessment platform designed for students and institutions to learn, compete, and grow technically.",
      tech: ["Vue.js", "Flask", "Tailwind"],
      color: "from-purple-500 to-pink-500",
      link: "#",
    },
    {
      icon: "📚",
      title: "EduTools",
      description:
        "Interactive web tools built for students and teachers to simplify academic workflows with an intuitive, user-friendly design.",
      tech: ["HTML/CSS", "JavaScript"],
      color: "from-cyan-500 to-blue-500",
      link: "#",
    },
    {
      icon: "🤖",
      title: "AI Chatbot – DialogFlow Assistant",
      description:
        "An intelligent chatbot powered by Google DialogFlow for businesses to automate support and enhance user interaction.",
      tech: ["DialogFlow", "Python", "NLP"],
      color: "from-green-500 to-emerald-400",
      link: "#",
    },
    {
      icon: "💼",
      title: "Business CRM System",
      description:
        "A powerful customer relationship management solution to streamline business operations, sales tracking, and analytics.",
      tech: ["MERN Stack", "AWS"],
      color: "from-orange-500 to-yellow-400",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-white via-indigo-50 to-purple-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
          Featured{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            Projects
          </span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore our innovative projects that showcase our expertise in
          software development, automation, and business solutions.
        </p>

        {/* Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 text-white shadow-md bg-gradient-to-br ${project.color} transform hover:scale-105 hover:shadow-xl transition-all duration-300`}
            >
              <div className="text-5xl mb-4">{project.icon}</div>
              <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
              <p className="text-base opacity-90 mb-4">{project.description}</p>
              <div className="flex flex-wrap justify-center gap-2 mb-5">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                className="inline-block bg-white/90 text-indigo-700 font-semibold px-5 py-2 rounded-lg hover:bg-white transition-all duration-300"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16">
          <a
            href="#contact"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full shadow-lg font-medium hover:opacity-90 transition"
          >
            Start Your Project →
          </a>
        </div>
      </div>
    </section>
  );
}
