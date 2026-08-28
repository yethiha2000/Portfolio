import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Shield } from "lucide-react";
import { projects } from "../data/projects";
import { SectionLabel } from "./About";

export default function Projects() {
  return (
    <section id="projects" className="px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>03 / PROJECTS</SectionLabel>
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Things I&apos;m building.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
            A mixture of educational technology, application development and cybersecurity projects.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .06 }} whileHover={{ y: -7 }} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-blue-400/10 p-3 text-blue-400">
                  {project.category === "Security" ? <Shield size={20} /> : <Code2 size={20} />}
                </div>
                <ArrowUpRight size={20} className="text-slate-700 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400" />
              </div>
              <p className="mt-7 font-mono-tech text-[10px] uppercase tracking-[.2em] text-green-400/70">{project.category}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-7 text-slate-500">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => <span key={tag} className="rounded-md bg-white/5 px-2.5 py-1.5 font-mono-tech text-[10px] text-slate-500">{tag}</span>)}
              </div>
              <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-blue-400 to-green-400 transition-transform duration-500 group-hover:scale-x-100" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}