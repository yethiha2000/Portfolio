import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, ShieldCheck } from "lucide-react";
import { SectionLabel } from "./About";

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Thanks! Please connect this form to an email service before using it in production.");
  }

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>04 / CONTACT</SectionLabel>
        <div className="mt-8 grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
          <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-3xl p-7 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-400/10 text-green-400"><ShieldCheck size={23} /></div>
            <h2 className="mt-6 text-3xl font-bold text-white">Let&apos;s build something useful.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Whether you want to discuss a project, technology, education or cybersecurity, feel free to reach out.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"><Linkedin size={17} /> LinkedIn</a>
            </div>
          </motion.div>

          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-3xl p-7 sm:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" type="text" />
              <Field label="Email" name="email" type="email" />
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-xs font-medium text-slate-400">Message</label>
              <textarea id="message" name="message" required rows="6" placeholder="Tell me what you're working on..." className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-700 focus:border-blue-400/50" />
            </div>
            <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"><Send size={17} /> Send Message</button>
            <p className="mt-4 flex items-center justify-center gap-2 text-center font-mono-tech text-[10px] text-slate-600"><Mail size={12} /></p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-medium text-slate-400">{label}</label>
      <input id={name} name={name} type={type} required autoComplete={name} placeholder={`Your ${label.toLowerCase()}`} className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-700 focus:border-blue-400/50" />
    </div>
  );
}