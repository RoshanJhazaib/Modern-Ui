import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 border-t border-white/10 py-12 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Top Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-blue-400 to-cyan-500 bg-clip-text text-transparent mb-4">
              TechWave Developers
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building scalable, modern, and high-performance digital solutions
              for startups and enterprises worldwide.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition">About Us</li>
              <li className="hover:text-white cursor-pointer transition">Careers</li>
              <li className="hover:text-white cursor-pointer transition">Blog</li>
              <li className="hover:text-white cursor-pointer transition">Contact</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition">Web Development</li>
              <li className="hover:text-white cursor-pointer transition">UI/UX Design</li>
              <li className="hover:text-white cursor-pointer transition">Custom Software</li>
              <li className="hover:text-white cursor-pointer transition">AI Solutions</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:bg-blue-600 transition">
                <Github className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:bg-blue-600 transition">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:bg-blue-600 transition">
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-6 border-t border-white/10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} TechWave Developers. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;