import React from "react";
import { plans } from "./CodeExample";
import { Check, Star } from "lucide-react";
import { motion } from "motion/react";

function Pricing() {
  return (
    <section className="relative py-16 px-6 sm:py-20 lg:px-8" id="Pricing">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl mb-3 lg:text-6xl font-semibold leading-tight">
            <span className="block text-white">Simple Transparent Pricing</span>
            <span className="block bg-gradient-to-r from-white via-blue-400 to-cyan-500 bg-clip-text text-transparent">
              Plane
            </span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Choose the plan that best fits your team and start building smarter
            today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {plans.map((plane, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative overflow-visible bg-slate-900/50 border rounded-xl backdrop-blur-sm p-6 sm:rounded-4xl lg: sm:p-8 ${
                plane.popular
                  ? "shadow-xl shadow-blur-500/20 border-blue-500 lg:scale-110"
                  : "border-slate-800 hover:border-slate-700"
              }`}
            >
              {plane.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="absolute -top-2 left-1/2 -translate-x-1/2"
                >
                  <div className="flex items-center bg-gradient-to-b px-3 py-2 sm:text-sm shadow-lg text-xs from-blue-500 to-cyan-500 space-x-2 rounded-full">
                    <Star className="w-3 h-3 fill-white sm:h-4" />
                    <span>Most Popular</span>
                  </div>
                </motion.div>
              )}

              <div className="text-center">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{plane.name}</h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">{plane.description}</p>
                <div className="flex items-center justify-center">
                  <span className="text-3xl bg-gradient-to-b text-transparent font-bold from-blue-500 to-cyan-500 sm:text-3xl lg:text-5xl bg-clip-text">
                    {plane.price}
                  </span>
                  <span className="text-gray-400">/month</span>
                </div>
              </div>

              <ul className="space-y-3 mt-5 mb-3 flex-row sm:mb-8 sm:space-y-5">
                {plane.features.map((feature, featureKey) => (
                  <li key={featureKey} className="flex items-center space-x-2">
                    <div className="rounded-full w-4 h-4 flex-shrink-0 flex justify-center items-center bg-blue-500/20">
                      <Check className="w-2.5 h-2.5 sm:h-3 sm:w-3 text-gray-200" />
                    </div>
                    <span className="text-gray-400 text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-lg w-full px-3 cursor-pointer sm:py-3 py-2.5 ${
                  plane.popular
                    ? "bg-gradient-to-b font-bold from-blue-500 to-cyan-500"
                    : "bg-white/10 border-white/10 hover:bg-white/10"
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;