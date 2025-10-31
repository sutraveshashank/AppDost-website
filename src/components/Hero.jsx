

import React from "react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 py-20 px-6">
      {/* Decorative blurred background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(167,139,250,0.2),_transparent_60%)]"></div>

      <div className="relative z-10 container mx-auto flex flex-col items-center text-center gap-10">
        {/* Header Section */}
        <div className="space-y-6 max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-700">
            <span>🚀</span> Complete IT Solution Provider Since 2025
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Transform Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
              Ideas
            </span>{" "}
            Into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-600">
              Digital Reality
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your trusted partner for comprehensive IT solutions — from web and
            mobile apps to enterprise-grade platforms. We build technology that
            transforms your business.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#services"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg shadow-md font-medium hover:opacity-90 transition"
            >
              Explore Our Services →
            </a>
            <a
              href="#contact"
              className="bg-white border border-indigo-200 text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition"
            >
              Get Free Consultation
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 text-sm shadow-sm">
              ✅ <span>100% Client Satisfaction</span>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 text-sm shadow-sm">
              🔒 <span>Secure & Scalable</span>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 text-sm shadow-sm">
              ⏰ <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* Service Icons Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 w-full max-w-5xl">
          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <div className="text-4xl mb-3">💻</div>
            <h3 className="font-semibold text-lg">Web Development</h3>
            <p className="text-gray-500 text-sm mt-1">
              +10 responsive and scalable web projects delivered.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <div className="text-4xl mb-3">📱</div>
            <h3 className="font-semibold text-lg">Mobile Apps</h3>
            <p className="text-gray-500 text-sm mt-1">
              +4 modern Android applications built for performance.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg">Fast Delivery</h3>
            <p className="text-gray-500 text-sm mt-1">
              On-time project completion with agile processes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


