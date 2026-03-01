import { ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react";
import React, { useEffect, useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { codeExamples, floatingCard } from "./CodeExample";
import { motion } from "motion/react";

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("App.jsx");

  const handleMouse = (e) => setMousePosition({ x: e.clientX, y: e.clientY });

  useEffect(() => {
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section className="relative min-h-screen pt-28 flex items-center justify-center py-16 px-6 sm:px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(59,130,246,0.15),transparent 40%`,
        }}
      ></div>

      <div className="relative mx-auto max-w-7xl  w-full ">
        <div className="mx-auto max-w-7xl  text-center lg:text-left flex  flex-col lg:grid lg:grid-cols-2 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 border border-white/20  border-blur-300 bg-blue-500/10 rounded-full  sm:px-4 mb-4 sn:mb-5 py-2 px-4"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-blue-100 sm:text-sm text-xs">
                Code With Roshan
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.2 } },
              }}
              className="text-5xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 leading-tight"
            >
              <motion.span
                variants={{ hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                className="block text-transparent mb-2 bg-clip-text bg-gradient-to-b from-white via-blue-100 to-cyan-100"
              >
                Code Faster
              </motion.span>
              <motion.span
                variants={{ hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                className="block text-transparent mb-2 bg-clip-text bg-gradient-to-r from-white via-blue-800 to-cyan-800"
              >
                Build Better
              </motion.span>
              <motion.span
                variants={{ hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                className="block text-transparent mb-2 bg-clip-text bg-gradient-to-b from-white via-blue-100 to-cyan-100"
              >
                With CodeFlow AI
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="lg:text-lg font-medium text-sm md:text-base max-w-2xl mb-5 sm:mb-8 lg:mx-0 text-gray-400 mx-auto"
            >
              Building powerful digital solutions with modern technologies,
              clean architecture, and performance-driven development.
            </motion.p>

            <div className="flex flex-col gap-3 mb-8 sm:mb-12 sm:gap-4  items-center justify-center lg:justify-start  sm:flex-row">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex group sm:text-base py-4 px-4 space-x-2 w-full sm:w-auto items-center justify-center bg-gradient-to-r from-blue-600 sm:py-5 to-blue-400 rounded-lg"
              >
                <span>Start Coding Here</span>
                <ArrowRight className="w-4 h-4 sm:h-5 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex group py-4 px-4 gap-2 w-full sm:w-auto items-center justify-center bg-white/5 sm:text-base backdrop-blur-sm border border-white from-blue-600 sm:py-5 to-blue-400 rounded-lg"
              >
                <div className="p-3 rounded-full bg-white/10 transition-colors">
                  <Play className="w-4 h-4 sm:h-5 fill-white " />
                </div>
                <span>Watch Demo</span>
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full relative order-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative bg-white/5 backdrop-blur-xl rounded-xl p-3 sm:p-4 shadow-2xl border-white/10"
            >
              {/* code box and tabs unchanged */}
              <div className="overflow-hidden rounded-lg backdrop-blur-sm  bg-gradient-to-br from-gray-900/20 to-gray-900/20 h-[280px] sm:h-[350px] lg:h-[450px]">
                <div className="flex items-center justify-between px-3 py-2 sm:px-4 bg-white/5 backdrop-blur-lg border-b border-white/10">
                  <div className="flex items-center space-x-1 sm:space-x-2 ">
                    <div className="bg-red-500 rounded-full w-2 h-2"></div>
                    <div className="bg-yellow-500 rounded-full w-2 h-2"></div>
                    <div className="bg-green-500 rounded-full w-2 h-2"></div>
                    <span>
                      Code <span className="text-blue-600">Roshan</span>
                    </span>
                  </div>
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>

                <div className="p-3 sm:p-4 h-full relative">
                  <div className="flex space-x-1 sm:space-x-2 mb-3 sm:mb-4 overflow-x-auto">
                    <button
                      onClick={() => setActiveTab("App.jsx")}
                      className={`py-2 px-3 rounded-t-lg backdrop-blur-sm ${
                        activeTab === "App.jsx"
                          ? "bg-blue-500/30 text-white border-blur-400/20"
                          : "bg-white/50 text-gray-300 hover:bg-white/10  border-white/10"
                      } text-xs sm:text-xs text-gray-300`}
                    >
                      App.jsx
                    </button>
                    <button
                      onClick={() => setActiveTab("Navbar.jsx")}
                      className={`py-2 px-3 rounded-t-lg backdrop-blur-sm ${
                        activeTab === "Navbar.jsx"
                          ? "bg-blue-500/30 text-white border-blur-400/20"
                          : "bg-white/50 text-gray-300 hover:bg-white/10  border-white/10"
                      } text-xs sm:text-xs text-gray-300`}
                    >
                      Navbar.jsx
                    </button>
                    <button
                      onClick={() => setActiveTab("Home.jsx")}
                      className={`py-2 px-3 rounded-t-lg backdrop-blur-sm ${
                        activeTab === "Home.jsx"
                          ? "bg-blue-500/30 text-white border-blur-400/20"
                          : "bg-white/50 text-gray-300 hover:bg-white/10  border-white/10"
                      } text-xs sm:text-xs text-gray-300`}
                    >
                      Home.jsx
                    </button>
                  </div>

                  <div className="overflow-hidden relative flex-grow">
                    <SyntaxHighlighter
                      language="javascript"
                      style={nightOwl}
                      customStyle={{
                        margin: 0,
                        borderRadius: "8px",
                        fontSize: "13px",
                        lineHeight: "1.4",
                        height: "100%",
                        border: "2px solid #3c3c3c",
                      }}
                    >
                      {codeExamples[activeTab]}
                    </SyntaxHighlighter>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className={`hidden lg:block absolute right-5 bottom-4 overflow-hidde ${floatingCard[activeTab].bgColor} backdrop-blur-xl rounded-lg p-4 border border-white/20`}
              >
                <div className="flex space-x-3 items-center">
                  <div>{floatingCard[activeTab].icon}</div>
                  <span className={`font-medium text-lg ${floatingCard[activeTab].textColor}`}>
                    {floatingCard[activeTab].title}
                  </span>
                </div>

                <div className={`text-sm font-medium ${floatingCard[activeTab].conectColor}`}>
                  {floatingCard[activeTab].contact}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;