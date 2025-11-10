import { Github, Linkedin, Mail, FileDown } from 'lucide-react';

import myImage from '../asset/seun-bamidele-1.png';
import myResume from '../asset/Seun-Bamidele.pdf';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMzNBNEEiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAtMTBjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6TTI2IDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block mb-4">
              <span className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium border border-emerald-500/20">
                Seun Bamidele
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Full Stack
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Web Developer
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
             Passionate about crafting robust and scalable web applications using modern technologies. I specialize in React, PHP(Laravel), 
             and full-stack development building high-performing, user-friendly digital solutions that drive results.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <a
               href="mailto:seunbamidele92@gmail.com"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-lg font-semibold border border-slate-700 transition-all duration-300 hover:scale-105"
              >
                View Projects
              </a>
            </div>

            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://github.com/Bamideleo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-slate-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-emerald-500"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="www.linkedin.com/in/seun-bamidele"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-slate-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-emerald-500"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:seunbamidele92@gmail.com"
                className="w-12 h-12 bg-slate-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-emerald-500"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href={myResume}
                download
                className="w-12 h-12 bg-slate-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-emerald-500"
              >
                <FileDown className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-emerald-500/30 shadow-2xl shadow-emerald-500/20">
                <img
                  src={myImage}
                  alt="Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-slate-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
