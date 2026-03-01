import React from "react";
import { testimonials } from "./CodeExample";
import { motion } from "motion/react";

const Testimonals = () => {
  return (
    <section className="relative py-16 px-6 sm:py-20 lg:px-8" id="Testimonals">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16"
        >
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-5xl sm:text-5xl mb-3 lg:text-5xl font-semibold leading-tight">
              <span className="block text-white">
                What Developers are saying about us
              </span>
              <span className="block bg-gradient-to-r from-white via-blue-400 to-cyan-500 bg-clip-text text-transparent">
                Plane
              </span>
            </h1>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              Choose the plan that best fits your team and start building
              smarter today.
            </p>
          </div>

          <div className="lg:w-1/2 w-full">
            <div>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-slate-900/50 mb-3 rounded-xl p-4 sm:p-6 backdrop-blur-sm border border-white/10"
                >
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="flex-shrink-0">
                      <div className="text-4xl bg-gradient-to-r from-white via-blue-400 to-cyan-500 bg-clip-text text-transparent">
                        "
                      </div>
                    </div>

                    <div className="flex-grow">
                      <p className="mb-3 leading-relaxed">{testimonial.review}</p>

                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <motion.img
                          whileHover={{ scale: 1.05 }}
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-10 h-10 rounded-full object-cover sm:h-12 sm:w-12"
                        />
                        <div className="flex flex-col">
                          <span>{testimonial.name}</span>
                          <span>{testimonial.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonals;