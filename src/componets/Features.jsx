import React from "react";
import { features } from "./CodeExample";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { motion } from "motion/react";

const Features = () => {
  return (
    <section className="relative py-16 px-6 sm:py-20 lg:px-8" id="Features">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            <span className="block text-white">Your Complete Development</span>
            <span className="block bg-gradient-to-r from-white via-blue-400 to-cyan-500 bg-clip-text text-transparent">
              Workflow
            </span>
          </h1>
        </motion.div>

        {/* Features */}
        <div className="space-y-24">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: feature.imagePosition === "right" ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col lg:flex-row items-center gap-16 ${
                feature.imagePosition === "right" ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Code Side */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="flex-1 w-full"
              >
                <div className="relative group">
                  <div className="bg-gray-900 p-6 border overflow-hidden group-hover:border-blue-600/50 backdrop-blur-md border-gray-500/20 rounded-2xl transition duration-300">
                    <div className="bg-gray-950 p-4 font-mono rounded-xl text-xs sm:text-sm">
                      <div className="flex items-center mb-4">
                        <div className="flex items-center space-x-2">
                          <div className="bg-red-500 rounded-full w-3 h-3"></div>
                          <div className="bg-yellow-500 rounded-full w-3 h-3"></div>
                          <div className="bg-green-500 rounded-full w-3 h-3"></div>
                        </div>
                        <span className="text-xs text-gray-300 ml-4">
                          {feature.title}
                        </span>
                      </div>

                      <SyntaxHighlighter
                        language="javascript"
                        style={nightOwl}
                        customStyle={{
                          margin: 0,
                          background: "transparent",
                          borderRadius: "8px",
                          fontSize: "13px",
                          lineHeight: "1.5",
                          border: "1px solid #2a2a2a",
                        }}
                      >
                        {feature.code}
                      </SyntaxHighlighter>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Text Side */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex-1 w-full"
              >
                <div className="max-w-lg mx-auto text-center lg:text-left lg:mx-0">
                  <h3 className="mb-6 text-3xl sm:text-4xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;