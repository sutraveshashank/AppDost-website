

import React from "react";

export default function OpenSource() {
  return (
    <section
      id="opensource"
      className="bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 py-20 px-6"
    >
      <div className="container mx-auto text-center">
        {/* Section Header */}
        <h2 className="text-4xl font-extrabold mb-4 text-indigo-700">
          Open Source & Innovation Projects
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We believe in contributing to the tech community through innovation,
          automation, and research projects that solve real-world problems.
        </p>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* DeepFake Detection */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all hover:scale-105">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-3xl shadow-lg mb-4">
              🤖
            </div>
            <p className="text-sm text-gray-500 mb-3">
              AI-based detection of manipulated media
            </p>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              DeepFake Detection
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              Advanced deep learning model for detecting fake or altered media
              using neural networks.
            </p>
            <a
              href="https://github.com/priyesranjan/DeepFake"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
            >
              View on GitHub →
            </a>
          </div>

          {/* NooBot */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all hover:scale-105">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-3xl shadow-lg mb-4">
              🐍
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Smart automation using Python
            </p>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">NooBot</h3>
            <p className="text-gray-500 text-sm mb-4">
              Intelligent Python automation bot designed to perform data
              processing and task scheduling.
            </p>
            <a
              href="https://github.com/priyesranjan/NooBot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
            >
              View on GitHub →
            </a>
          </div>

          {/* EduTools */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all hover:scale-105">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-600 flex items-center justify-center text-3xl shadow-lg mb-4">
              📚
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Interactive educational resources
            </p>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              EduTools
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              A collection of web-based tools and study aids designed for
              students and teachers alike.
            </p>
            <a
              href="https://github.com/priyesranjan/edutools"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
            >
              View on GitHub →
            </a>
          </div>

          {/* DialogFlow Chatbot */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all hover:scale-105">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-3xl shadow-lg mb-4">
              💬
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Conversational AI Assistant
            </p>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              DialogFlow Chatbot
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              Google DialogFlow ES-powered chatbot that provides natural
              language support for customer interactions.
            </p>
            <a
              href="https://github.com/priyesranjan/chatbot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
            >
              View on GitHub →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
