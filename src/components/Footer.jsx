import { Heart, Terminal } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2 font-mono-tech text-xs text-slate-500">
          <Terminal size={15} className="text-green-400" />
        </div>
        <p className="flex items-center gap-1 text-xs text-slate-600">
          
        </p>
      </div>
    </footer>
  );
}