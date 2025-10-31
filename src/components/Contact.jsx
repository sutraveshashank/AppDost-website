import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 text-white"
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Get in <span className="text-yellow-300">Touch</span>
        </h2>
        <p className="text-indigo-100 mb-12 max-w-2xl mx-auto">
          Let's discuss how we can help transform your ideas into reality with
          cutting-edge technology and expert development.
        </p>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left mb-16">
          {/* Website */}
          <div className="bg-white/10 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-2">🌐 Website</h3>
            <a
              href="https://www.appdost.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-200 hover:text-white transition"
            >
              www.appdost.in
            </a>
          </div>

          {/* Email */}
          <div className="bg-white/10 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-2">📧 Email</h3>
            <p>
              <a
                href="mailto:contact@appdost.in"
                className="block text-indigo-100 hover:text-yellow-200 transition"
              >
                contact@appdost.in
              </a>
              <a
                href="mailto:hr@appdost.in"
                className="block text-indigo-100 hover:text-yellow-200 transition"
              >
                hr@appdost.in
              </a>
            </p>
          </div>

          {/* Locations */}
          <div className="bg-white/10 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-2">📍 Locations</h3>
            <p className="text-indigo-100 leading-relaxed">
              <strong>HQ:</strong> Patna, Bihar <br />
              <strong>Motihari</strong>, Bihar <br />
              <strong>Banka</strong>, Bihar
            </p>
          </div>

          {/* Phone */}
          <div className="bg-white/10 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-2">📞 Phone</h3>
            <p className="text-indigo-100">
              +91 76350 75422 <br />
              +91 11 6929 0750
            </p>
          </div>

          {/* Office Hours */}
          <div className="bg-white/10 rounded-xl p-6 shadow-md md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold mb-2">🕒 Working Hours</h3>
            <p className="text-indigo-100">
              Monday - Saturday: <br />
              9:00 AM - 6:00 PM IST
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              placeholder="Full Name"
              className="p-3 rounded-lg w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="p-3 rounded-lg w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              required
            />
          </div>

          <textarea
            placeholder="Your Message"
            className="p-3 rounded-lg w-full h-32 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300 mb-6"
            required
          ></textarea>

          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-indigo-800 font-semibold px-8 py-3 rounded-lg shadow-md transition"
          >
            Send Message →
          </button>
        </form>
      </div>
    </section>
  );
}
