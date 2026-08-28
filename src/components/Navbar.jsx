import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4">
      <nav className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-slate-950/75 px-5 py-3 backdrop-blur-xl">
        <a href="#home" className="flex items-center gap-2 font-mono-tech text-sm font-semibold">
          <Terminal size={18} className="text-blue-400" />
          <span>yethiha<span className="text-green-400">@</span>dev</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-slate-400 transition hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-slate-300 md:hidden" aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-slate-950/95 p-3 backdrop-blur-xl md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}