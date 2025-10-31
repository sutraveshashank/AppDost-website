

import React from "react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            AppDost
          </span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Delivering innovative IT solutions since 2025. We transform ideas into
          powerful digital experiences through design, technology, and strategy.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-md p-8 border-t-4 border-indigo-500 hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-semibold mb-3 text-indigo-700">🌍 Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To empower businesses and individuals by providing intelligent,
              scalable, and sustainable digital solutions that drive innovation
              and growth.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-md p-8 border-t-4 border-purple-500 hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-semibold mb-3 text-purple-700">💡 Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              We strive to deliver excellence in every line of code — combining
              creativity, technology, and customer focus to bring ideas to life.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-md p-8 border-t-4 border-blue-500 hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-semibold mb-3 text-blue-700">🚀 Our Journey</h3>
            <p className="text-gray-600 leading-relaxed">
              Started as a small tech initiative in Bihar, AppDost has grown
              into a complete IT solution provider serving startups, businesses,
              and educational institutions across India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
