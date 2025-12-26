import { Code2, Database, Layout, Smartphone, Globe, Terminal } from 'lucide-react';

const skillCategories = [
  {
    icon: Code2,
    title: 'Frontend Development',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS']
  },
  {
    icon: Database,
    title: 'Backend Development',
    skills: ['Java', 'Spring', 'Python', 'PHP']
  },
  {
    icon: Layout,
    title: 'UI/UX Design',
    skills: ['Figma', 'Responsive Design']
  },
  {
    icon: Terminal,
    title: 'DevOps & Tools',
    skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Linux','Argo CD','Jenkins','Grafana','Prometheus','Kubernetes']
  },
  {
    icon: Smartphone,
    title: 'Windows Server',
    skills: ['IIS', 'PM2', 'NSSM']
  },
  {
    icon: Globe,
    title: 'Database',
    skills: ['MSSQL', 'MONGO DB', 'Postgresql']
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-32 bg-black px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 mb-4">
            What I do
          </div>
          <h2 className="text-4xl md:text-6xl mb-4 text-white">
            Skills & Expertise
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive set of skills to bring your ideas to life
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group bg-slate-900/50 p-8 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-xl mb-4 text-white">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-slate-800 text-slate-200 rounded-lg text-sm border border-slate-700 hover:border-purple-500/50 hover:bg-slate-700 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}