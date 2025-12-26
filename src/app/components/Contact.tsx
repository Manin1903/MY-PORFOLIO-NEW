import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Github, Linkedin } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-32 bg-black px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 mb-4">
            Let's connect
          </div>
          <h2 className="text-4xl md:text-6xl mb-4 text-white">
            Get In Touch
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can work together
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl mb-6 text-white">
                Let's Work Together
              </h3>
              
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>
            
            <div className="space-y-6">
              <a href="mailto:john.developer@example.com" className="flex items-start gap-4 group cursor-pointer">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-1 text-white text-lg">Email</h4>
                  <p className="text-slate-300 group-hover:text-purple-400 transition-colors">sokmanin.1918@gmail.com</p>
                </div>
              </a>
              
              <a href="tel:+15551234567" className="flex items-start gap-4 group cursor-pointer">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-1 text-white text-lg">Phone</h4>
                  <p className="text-slate-300 group-hover:text-purple-400 transition-colors">0973614563</p>
                </div>
              </a>
              
              <div className="flex items-start gap-4 group">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-1 text-white text-lg">Location</h4>
                  <p className="text-slate-300">Phnom Penh</p>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="pt-8">
              <h4 className="text-white mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <a href="https://github.com/Manin1903" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border-2 border-slate-700 rounded-lg flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all">
                  <Github className="w-5 h-5 text-slate-300" />
                </a>
                <a href="https://www.linkedin.com/in/sarinsok-manin-4b1555347/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border-2 border-slate-700 rounded-lg flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all">
                  <Linkedin className="w-5 h-5 text-slate-300" />
                </a>
                <a href="sokmanin.1918@gmail.com" className="w-12 h-12 border-2 border-slate-700 rounded-lg flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all">
                  <Mail className="w-5 h-5 text-slate-300" />
                </a>
              </div>
            </div>
          </div>
          
          <div>
            <form onSubmit={handleSubmit} className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
              <div className="mb-6">
                <label htmlFor="name" className="block mb-2 text-slate-200 text-sm">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-700 bg-slate-800/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="email" className="block mb-2 text-slate-200 text-sm">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-700 bg-slate-800/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block mb-2 text-slate-200 text-sm">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-slate-700 bg-slate-800/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                {!isSubmitting && <Send className="w-5 h-5" />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}