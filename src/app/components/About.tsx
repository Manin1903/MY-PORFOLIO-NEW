import { Download } from "lucide-react";

export function About() {
  return (
    <section
      id="about"
      className="py-32 bg-black px-6 border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 mb-4">
            Get to know me
          </div>
          <h2 className="text-4xl md:text-6xl mb-4 text-white">About Me</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Passionate developer dedicated to creating exceptional digital
            experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="space-y-6">
              <div className="group">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-lg text-slate-300 leading-relaxed">
                    Hi! I’m a Full-Stack Developer & DevOps Engineer with over 2
                    years of experience designing, developing, and deploying web
                    applications that solve real-world business problems. I
                    specialize in building seamless user experiences while
                    ensuring robust, secure, and scalable backend systems
                    powered by modern DevOps practices.
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-lg text-slate-300 leading-relaxed">
                    My journey in tech began with a deep curiosity about how
                    systems work end-to-end. Over time, this curiosity evolved
                    into a career where I build complete solutions—from
                    intuitive front-end interfaces and reliable APIs to
                    automated CI/CD pipelines and cloud-native deployments.
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-lg text-slate-300 leading-relaxed">
                    When I'm not coding, you can find me contributing to
                    open-source projects, writing technical blogs, or exploring
                    new technologies.
                  </p>
                </div>
              </div>
            </div>

           <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="SARINSOK MANIN(CV).pdf"
              download="Manin_Sarinsok_CV.pdf"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Download className="w-5 h-5" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-slate-700 text-white rounded-lg hover:border-purple-500 hover:bg-purple-500/10 transition-all"
            >
              <span>Let's Talk</span>
            </a>
          </div>

          </div>

          <div className="order-1 md:order-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <img
                src="https://images.unsplash.com/photo-1581374820531-029275791beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY2NjEyMDEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Developer workspace"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          <div className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-colors">
            <div className="text-4xl md:text-5xl bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
              2+
            </div>
            <div className="text-slate-400">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-colors">
            <div className="text-4xl md:text-5xl bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
              10+
            </div>
            <div className="text-slate-400">Projects Completed</div>
          </div>
          <div className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-colors">
            <div className="text-4xl md:text-5xl bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
              15+
            </div>
            <div className="text-slate-400">Happy Clients</div>
          </div>
          <div className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-colors">
            <div className="text-4xl md:text-5xl bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
              15+
            </div>
            <div className="text-slate-400">Awards Won</div>
          </div>
        </div>
      </div>
    </section>
  );
}
