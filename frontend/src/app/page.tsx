import { LayoutTemplate, Cpu, Database, Github } from 'lucide-react';

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] bg-[#0a0a0a] text-white">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start max-w-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-600 rounded-2xl shadow-lg ring-4 ring-blue-500/20">
            <LayoutTemplate className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[32px] font-black tracking-tightest leading-none">WWM PROJECT</h1>
        </div>

        <p className="text-[#a1a1a1] text-lg leading-relaxed max-w-lg">
          Welcome to your new fullstack template. 
          Built with <span className="text-white font-semibold">Next.js 16</span> and <span className="text-white font-semibold">FastAPI</span>.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <div className="p-6 bg-[#171717] rounded-xl border border-white/5 hover:border-white/10 transition-all group">
            <Cpu className="w-6 h-6 mb-4 text-blue-400 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-bold mb-1">Frontend</h3>
            <p className="text-sm text-[#737373]">Next.js App Router, Tailwind, TypeScript, Lucide Icons</p>
          </div>
          <div className="p-6 bg-[#171717] rounded-xl border border-white/5 hover:border-white/10 transition-all group">
            <Database className="w-6 h-6 mb-4 text-teal-400 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-bold mb-1">Backend</h3>
            <p className="text-sm text-[#737373]">FastAPI Python, Pydantic v2, CORS-ready, REST API</p>
          </div>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row w-full pt-4">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-white text-black gap-2 hover:bg-[#ccc] text-sm sm:text-base h-12 px-8 sm:px-10 font-bold"
            href="http://localhost:8000/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Backend Docs
          </a>
          <a
            className="rounded-full border border-solid border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-12 px-8 sm:px-10 font-medium"
            href="https://github.com/corona89/wwm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-5 h-5 mr-3" />
            View GitHub
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-sm text-[#737373]">
         © 2026 WWM PROJECT • Built with OpenClaw 🦞
      </footer>
    </div>
  );
}
