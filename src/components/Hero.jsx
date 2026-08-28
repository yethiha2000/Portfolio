import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, GraduationCap, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

const roles = ["Primary School Teacher", "Web Developer", "Mobile App Developer", "Ethical Hacker"];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const delay = deleting ? 45 : text === current ? 1800 : 75;
    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setDeleting(true);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (!next) {
          setDeleting(false);
          setIndex((value) => (value + 1) % roles.length);
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return <span className="font-mono-tech text-blue-400">{text}<span className="ml-1 animate-pulse text-green-400">▋</span></span>;
}

export default function Hero() {
  return (
    <section id="home" className="grid-bg relative flex min-h-screen items-center px-5 pb-20 pt-32 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[1.3fr_.7fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2 text-xs text-green-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Teacher • Developer • Security Learner
          </div>

          <p className="mb-4 font-mono-tech text-sm text-slate-500"></p>

          <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Educating the Future.
            <br /><span className="text-slate-400">Coding the Present.</span>
            <br /><span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">Securing the Web.</span>
          </h1>

          <div className="mt-8 min-h-8 text-base sm:text-lg">
            <span className="text-slate-500">I&apos;m a </span><Typewriter />
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A Primary School Teacher passionate about technology, building useful digital experiences,
            developing mobile applications, and learning how to make the web safer.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-400">
              View Projects <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Badge icon={<GraduationCap size={15} />} text="Teacher" />
            <Badge icon={<Code2 size={15} />} text="Developer" />
            <Badge icon={<ShieldCheck size={15} />} text="Security Learner" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }} className="hidden lg:block">
          <div className="glass glow-blue rounded-3xl p-6">
            <div className="mb-5 flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono-tech text-xs text-slate-500">portfolio.js</span>
            </div>
            <pre className="overflow-x-auto font-mono-tech text-sm leading-7"><code>
              <span className="text-purple-400">const</span> <span className="text-blue-300">developer</span> = {"{"}{"\n"}
              {"  "}<span className="text-slate-500">role:</span> <span className="text-green-300">&quot;Teacher + Developer&quot;</span>,{"\n"}
              {"  "}<span className="text-slate-500">focus:</span> [{"\n"}
              {"    "}<span className="text-green-300">&quot;Web Development&quot;</span>,{"\n"}
              {"    "}<span className="text-green-300">&quot;Mobile Apps&quot;</span>,{"\n"}
              {"    "}<span className="text-green-300">&quot;Cyber Security&quot;</span>{"\n"}
              {"  "}],{"\n"}
              {"  "}<span className="text-slate-500">mission:</span> <span className="text-green-300">&quot;Build. Learn. Secure.&quot;</span>{"\n"}
              {"};"}
            </code></pre>
            <div className="mt-6 rounded-xl border border-green-400/10 bg-green-400/5 p-4 font-mono-tech text-xs text-green-300">
              // curiosity drives innovation
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-600 transition hover:text-slate-300" aria-label="Scroll to About">
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}

function Badge({ icon, text }) {
  return <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-xs text-slate-400">{icon}{text}</div>;
}