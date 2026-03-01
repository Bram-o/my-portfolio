"use client";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-dark-purple/90 backdrop-blur-md border-b border-teal-muted/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo - Acts as Home */}
          <Link href="#hero" className="text-mint-white font-bold text-xl tracking-tighter">
            PORTFOLIO<span className="text-royal-blue">.</span>
          </Link>

          {/* Desktop Links - "Home" removed */}
          <div className="hidden md:flex items-center space-x-10">
            <Link href="#about" className="text-sm font-medium text-mint-white/80 hover:text-teal-muted transition-colors">
              About
            </Link>
            <Link href="#projects" className="text-sm font-medium text-mint-white/80 hover:text-teal-muted transition-colors">
              Projects
            </Link>
            <Link 
              href="https://wa.me/254708391663" 
              className="bg-royal-blue text-mint-white px-5 py-2 rounded-full text-sm font-bold hover:shadow-[0_0_20px_rgba(14,70,163,0.4)] transition-all"
            >
              Hire Me
            </Link>
          </div>

          {/* Mobile Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-mint-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16m-7 6h7" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-purple border-b border-teal-muted/10 px-4 py-6 space-y-4">
          <Link onClick={() => setIsOpen(false)} href="#about" className="block text-mint-white">About</Link>
          <Link onClick={() => setIsOpen(false)} href="#projects" className="block text-mint-white">Projects</Link>
          <Link onClick={() => setIsOpen(false)} href="#contact" className="block text-royal-blue font-bold">Hire Me</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;