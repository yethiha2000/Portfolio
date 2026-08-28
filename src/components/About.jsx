import { motion } from "framer-motion";
import { BookOpen, Lightbulb, Shield, Users } from "lucide-react";

export function SectionLabel({ children }) {
  return <p className="font-mono-tech text-xs tracking-[.2em] text-green-400">{children}</p>;
}

const values = [
  [BookOpen, "Teach", "I enjoy breaking difficult ideas into simple, understandable concepts."],
  [Lightbulb, "Build", "I turn ideas into practical web and mobile applications."],
  [Shield, "Secure", "I continuously study ethical hacking and defensive security."],
  [Users, "Mentor", "Teaching helps me communicate, collaborate and guide others."],
];

export default function About() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>01 / ABOUT ME</SectionLabel>
        <div className="mt-8 grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-3xl p-7 sm:p-9">
            <p className="font-mono-tech text-sm leading-8 text-slate-400">
              <span className="text-green-400">01</span> Teaching taught me patience.<br />
              <span className="text-green-400">02</span> Coding taught me persistence.<br />
              <span className="text-green-400">03</span> Security taught me curiosity.<br />
              <span className="text-green-400">04</span> Together, they shape how I solve problems.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A teacher who loves <span className="text-blue-400">technology.</span>
            </h2>
            <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
              My professional journey starts in the classroom, where communication, patience and problem-solving
              are part of everyday life. Outside the classroom, I explore software development and cybersecurity.
            </p>
            <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
              Teaching has changed the way I approach programming: instead of only asking whether something works,
              I also ask whether it is understandable, accessible and useful to the person using it.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {values.map(([Icon, title, text]) => (
                <div key={title} className="rounded-2xl border border-white/5 bg-white/[.025] p-5 transition hover:border-blue-400/20 hover:bg-white/[.04]">
                  <Icon size={20} className="text-blue-400" />
                  <h3 className="mt-3 font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}