


import React from "react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-gray-300 py-10 px-6 border-t border-gray-700">
      <div className="container mx-auto grid md:grid-cols-3 gap-10">
        {/* Column 1: Brand Info */}
        <div>
          <h2 className="text-2xl font-extrabold mb-3 text-yellow-400">
            AppDost
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            AppDost is a complete IT solution provider offering innovative web,
            mobile, and enterprise software development with a focus on quality
            and reliability.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-yellow-400">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#home" className="hover:text-yellow-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-400 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-yellow-400 transition">
                Featured Projects
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-yellow-400 transition">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-yellow-400 transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#opensource" className="hover:text-yellow-400 transition">
                Open Source
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact & Social */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-yellow-400">
            Contact Us
          </h3>
          <p className="text-gray-400 text-sm mb-3">
            📧 contact@appdost.in <br />
            📞 +91 76350 75422
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-3">
            <a
              href="https://www.linkedin.com/company/appdost/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-400 text-2xl"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-400 text-2xl"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-400 text-2xl"
            >
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} AppDost. All rights reserved. | Designed by{" "}
        <span className="text-yellow-400 font-medium">Shashank</span>
      </div>
    </footer>
  );
}
