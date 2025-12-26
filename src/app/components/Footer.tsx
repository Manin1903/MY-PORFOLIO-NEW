import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white py-12 px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-4">
              SMJG.
            </h3>
            <p className="text-slate-400 mb-4">
              Full Stack Developer creating beautiful and functional web experiences.
            </p>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-slate-400 hover:text-purple-400 transition-colors">About</a>
              <a href="#skills" className="block text-slate-400 hover:text-purple-400 transition-colors">Skills</a>
              <a href="#projects" className="block text-slate-400 hover:text-purple-400 transition-colors">Projects</a>
              <a href="#contact" className="block text-slate-400 hover:text-purple-400 transition-colors">Contact</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://github.com/Manin1903"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-slate-700 rounded-lg flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sarinsok-manin-4b1555347/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-slate-700 rounded-lg flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:john@example.com"
                className="w-10 h-10 border border-slate-700 rounded-lg flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            <span>by Sarinsok Manin</span>
          </div>
          
          <p className="text-slate-400 text-sm">
            © 2025 All rights reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-110"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}