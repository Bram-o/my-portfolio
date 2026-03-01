"use client";
import React from "react";
import { Lightbulb, Code, Rocket } from "lucide-react";

const steps = [
  {
    title: "Discovery",
    desc: "We dive into the goals, target audience, and core problems to solve.",
    icon: <Lightbulb className="w-6 h-6" />,
  },
  {
    title: "Development",
    desc: "Writing clean, scalable code using Next.js and modern best practices.",
    icon: <Code className="w-6 h-6" />,
  },
  {
    title: "Launch",
    desc: "Performance optimization, SEO check, and deploying to the world.",
    icon: <Rocket className="w-6 h-6" />,
  },
];

const Process = () => {
  return (
    <section id="about" className="py-12 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-mint-white mb-4">
          How I <span className="text-royal-blue">Work</span>
        </h2>
        <div className="h-1 w-20 bg-teal-muted mx-auto rounded-full opacity-30"></div>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Connection Line (Desktop) */}
        <div className="hidden md:block absolute top-10 left-0 w-full h-[1px] bg-teal-muted/20 -z-10" />

        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-full bg-dark-purple border border-teal-muted/20 flex items-center justify-center text-teal-muted group-hover:border-royal-blue group-hover:text-royal-blue transition-all duration-500 mb-6 relative">
              {step.icon}
              <span className="absolute -top-1 -right-1 bg-royal-blue text-mint-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {index + 1}
              </span>
            </div>
            <h3 className="text-lg font-bold text-mint-white mb-2">{step.title}</h3>
            <p className="text-teal-muted/60 text-sm leading-relaxed max-w-xs">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

// THIS LINE IS THE MOST IMPORTANT:
export default Process;