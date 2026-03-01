"use client";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack store built with Next.js and Stripe integration.",
    tech: ["Next.js", "TypeScript", "Stripe"],
    link: "#",
    image: "/projects/ecommerce.png" // Local image in the public folder
  },
  {
    title: "AI Dashboard",
    description: "Real-time data visualization for machine learning models.",
    tech: ["React", "Tailwind", "Python"],
    link: "#",
    image: "/projects/ai-dashboard.png" // Local image in the public folder
  },
  {
    title: "Social Connect",
    description: "A community platform for developers to share snippets.",
    tech: ["Node.js", "PostgreSQL", "Prisma"],
    link: "#",
    image: "/projects/social-connect.png" // Local image in the public folder
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-10 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-mint-white">
          Selected <span className="text-royal-blue">Projects</span>
        </h2>
        <p className="text-teal-muted/60 mt-2">A glimpse into my recent work.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div key={index} className="group bg-white/5 rounded-3xl overflow-hidden border border-teal-muted/10 hover:border-teal-muted/30 transition-all">
           {/* Image Container */}
            <div className="relative h-48 w-full bg-royal-blue/10 overflow-hidden">
            <Image 
                src={project.image} 
                alt={project.title}
                fill // This makes the image fill the container
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            </div>
            
            <div className="p-6">
              <div className="flex gap-2 mb-3">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-widest text-teal-muted border border-teal-muted/30 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold text-mint-white mb-2">{project.title}</h3>
              <p className="text-teal-muted/70 text-sm mb-6">{project.description}</p>
              <Link 
                href={project.link}
                className="inline-block text-mint-white font-medium border-b-2 border-royal-blue hover:text-royal-blue transition-colors pb-1"
              >
                View Case Study →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;