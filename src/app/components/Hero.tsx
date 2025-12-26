import { Github, Linkedin, Mail, Download } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-black text-white px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 inline-block animate-fade-in">
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-400 to-pink-600 p-1 mx-auto">
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-6xl">
              👨‍💻
            </div>
          </div>
        </div>
        
        <div className="mb-4 text-purple-400">
          Welcome to my portfolio
        </div>
        
        <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-[rgba(0,0,0,0)] animate-fade-in">
          Sarinsok Manin
        </h1>
        
        <p className="text-xl md:text-3xl text-slate-300 mb-4">
          Full Stack Developer & DevOps Engineer
        </p>
        
        <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Crafting beautiful, functional, and scalable web experiences with modern technologies.
           Passionate about clean code, automation, and user-centric design.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#contact"
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            className="px-8 py-4 border-2 border-purple-400 rounded-full hover:bg-purple-400/10 transition-all transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="/resume.pdf"
            className="px-8 py-4 border-2 border-slate-600 rounded-full hover:border-slate-400 hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            <span>Resume</span>
          </a>
        </div>
        
        <div className="flex gap-6 justify-center">
          <a href="https://github.com/Manin1903" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors transform hover:scale-110">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/sarinsok-manin-4b1555347/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors transform hover:scale-110">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="sokmanin.1918@gmail.com" className="hover:text-purple-400 transition-colors transform hover:scale-110">
            <Mail className="w-6 h-6" />
          </a>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-purple-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}