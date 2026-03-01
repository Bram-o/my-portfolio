"use client";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-10 px-6">
      <div className="max-w-5xl mx-auto">
        {/* CTA Card */}
        <div className="bg-royal-blue rounded-3xl p-8 md:p-16 text-center shadow-2xl shadow-royal-blue/20">
          <h2 className="text-3xl md:text-5xl font-bold text-mint-white mb-6">
            Ready to start a <br /> project together?
          </h2>
          <p className="text-mint-white/80 text-lg mb-10 max-w-xl mx-auto">
            I'm currently available for freelance work and open to new opportunities. 
            Let's build something amazing.
          </p>
          <a 
            href="mailto:bramulupi@email.com" 
            className="inline-flex items-center gap-2 bg-mint-white text-dark-purple px-8 py-4 rounded-full font-bold hover:bg-teal-muted transition-colors"
          >
            Get in Touch <Mail size={20} />
          </a>
        </div>

        {/* Footer Links */}
        <div className="mt-20 pt-10 border-t border-teal-muted/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-teal-muted/50 text-sm">
            © 2026 Portfolio. Built with Next.js & Tailwind v4.
          </p>
          
          <div className="flex gap-8">
            <a href="https://github.com/Bram-o" className="text-teal-muted hover:text-mint-white flex items-center gap-1 transition-colors">
              Github <ArrowUpRight size={14} />
            </a>
            <a href="https://www.linkedin.com/in/bramuel-mulupi-55634a3b1/" className="text-teal-muted hover:text-mint-white flex items-center gap-1 transition-colors">
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;