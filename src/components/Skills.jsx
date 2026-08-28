import { motion } from "framer-motion";
import { Code2, Smartphone, ShieldCheck, GraduationCap } from "lucide-react";
import { SectionLabel } from "./About";

const groups = [
  [Code2, "Frontend & Backend", ["HTML", "CSS", "JavaScript", "React", "Vite", "Node.js", "Express", "REST APIs", "MongoDB"], "blue"],
  [Smartphone, "Mobile App Development", ["React Native", "Expo", "TypeScript", "Mobile UI/UX", "Responsive Design", "Offline-first Apps"], "green"],
  [ShieldCheck, "Ethical Hacking & Security", ["Linux", "Networking", "Nmap", "Burp Suite", "OWASP Top 10", "Web Security", "Reconnaissance", "Python Automation"], "green"],
  [GraduationCap, "Soft Skills", ["Teaching", "Mentoring", "Communication", "Problem Solving", "Critical Thinking", "Teamwork"], "blue"],
];

export default function Skills() {
  return (
    <section id="skills" className="px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>02 / SKILLS</SectionLabel>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {groups.map(([Icon, title, skills, color], index) => (
            <motion.div key={title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }} className={`glass rounded-3xl p-6 ${color === "green" ? "glow-green" : "glow-blue"}`}>
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-white/5 p-3"><Icon size={22} className={color === "green" ? "text-green-400" : "text-blue-400"} /></div>
                <h3 className="font-semibold text-white">{title}</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {skills.map((skill) => <span key={skill} className="rounded-lg border border-white/5 bg-black/20 px-3 py-2 font-mono-tech text-xs text-slate-400 transition hover:border-white/15 hover:text-white">{skill}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}