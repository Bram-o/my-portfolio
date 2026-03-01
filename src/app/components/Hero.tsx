"use client";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[70vh] flex items-center justify-center py-12 px-6">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-royal-blue/15 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Content */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-mint-white mb-6">
            Building Digital <br />
            <span className="text-teal-muted italic">Experiences.</span>
          </h1>
          <p className="max-w-xl text-lg text-teal-muted/80 mb-10 leading-relaxed mx-auto lg:mx-0">
            I’m a developer specializing in modern web applications. 
            Currently focused on creating clean, high-performance interfaces 
            with Next.js and Tailwind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="#projects" className="bg-royal-blue text-mint-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg shadow-royal-blue/20 text-center">
              View My Work
            </Link>
            <Link href="https://wa.me/254708391663" className="border border-teal-muted text-teal-muted px-8 py-3 rounded-full font-semibold hover:bg-teal-muted hover:text-dark-purple transition-all text-center">
              Contact Me
            </Link>
          </div>
        </div>

        {/* Right Side: Your Pic & Intro */}
        <div className="order-1 lg:order-2 flex flex-col items-center animate-float">
        <div className="relative group">
            {/* Decorative Ring with extra glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-royal-blue to-teal-muted rounded-full blur-md opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            
            {/* Profile Image */}
            <div className="relative w-80 h-80 md:w-100 md:h-100 rounded-full overflow-hidden border-4 border-dark-purple shadow-2xl">
            <Image 
                src="/projects/my-pic.png" 
                alt="Bram"
                fill
                className="object-cover"
            />
            </div>
            
            {/* Floating "Hi" Tag with Wave */}
            <div className="absolute -bottom-2 -right-2 bg-royal-blue text-mint-white px-4 py-2 rounded-2xl rotate-12 font-bold shadow-xl border-2 border-dark-purple whitespace-nowrap">
            Hi, I'm Bram! <span className="animate-wave">👋</span>
            </div>
        </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;