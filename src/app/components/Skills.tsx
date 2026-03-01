"use client";
import { Code2, Layout, Database, Terminal, Smartphone, Globe } from "lucide-react";

const skills = [
  { name: "Frontend", icon: <Layout className="w-8 h-8" />, desc: "React, Next.js, Tailwind CSS" },
  { name: "Backend", icon: <Database className="w-8 h-8" />, desc: "Node.js, PostgreSQL, Prisma" },
  { name: "Languages", icon: <Code2 className="w-8 h-8" />, desc: "TypeScript, JavaScript, Python" },
  { name: "DevOps", icon: <Terminal className="w-8 h-8" />, desc: "Docker, Vercel, Git" },
  { name: "Mobile", icon: <Smartphone className="w-8 h-8" />, desc: "React Native, Expo" },
  { name: "Web Design", icon: <Globe className="w-8 h-8" />, desc: "Figma, UI/UX, Framer Motion" },
];

const Skills = () => {
  return (
    <section className="py-10 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-mint-white mb-4">
          Technical <span className="text-royal-blue">Expertise</span>
        </h2>
        <div className="h-1 w-20 bg-teal-muted mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          // Inside the skills.map loop:
        <div 
        key={index} 
        className="group p-8 rounded-2xl bg-white/5 border border-teal-muted/10 
                    transition-all duration-300 ease-out
                    hover:bg-white/10 hover:border-royal-blue/50 hover:-translate-y-2 
                    hover:shadow-[0_0_30px_rgba(14,70,163,0.2)]"
        >
        <div className="text-teal-muted mb-4 group-hover:text-royal-blue group-hover:scale-110 transition-all duration-300">
            {skill.icon}
        </div>
        <h3 className="text-xl font-semibold text-mint-white mb-2">{skill.name}</h3>
        <p className="text-teal-muted/70 leading-relaxed text-sm">
            {skill.desc}
        </p>
        </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;