import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h4 className="text-blue-600 font-bold tracking-wider uppercase mb-2">Contact Me</h4>
          <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white">
            Let's Create Something Extraordinary Together
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 bg-gray-50 dark:bg-[#111] rounded-[3rem] p-8 md:p-16 border border-gray-200 dark:border-white/5">
          <div>
            <h3 className="text-3xl font-black text-black dark:text-white mb-4">Let's Create Magic!</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
              Have a project in mind or just want to discuss ideas? I'd love to hear from you. Reach out for inquiries, collaborations, or just to say hello.
            </p>
            
            <div className="space-y-4 mb-8">
              <h5 className="font-bold text-black dark:text-white text-xl mb-4">Include:</h5>
              {['Any Video Production Idea', 'Any Editing Idea', 'Any Animation Project', 'We Reply as Soon as Possible'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                  <CheckCircle2 className="text-blue-600" size={24} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1a1a1a] p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="user-name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Name</label>
                <input 
                  id="user-name"
                  name="name"
                  type="text" 
                  className="w-full px-[clamp(1rem,2vw,1.25rem)] py-[clamp(0.75rem,1.5vw,1rem)] rounded-xl bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600" 
                  placeholder="John Doe" 
                />
              </div>
              <div>
                <label htmlFor="user-email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Email</label>
                <input 
                  id="user-email"
                  name="email"
                  type="email" 
                  className="w-full px-[clamp(1rem,2vw,1.25rem)] py-[clamp(0.75rem,1.5vw,1rem)] rounded-xl bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600" 
                  placeholder="john@example.com" 
                />
              </div>
              <div>
                <label htmlFor="user-message" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea 
                  id="user-message"
                  name="message"
                  rows={4} 
                  className="w-full px-[clamp(1rem,2vw,1.25rem)] py-[clamp(0.75rem,1.5vw,1rem)] rounded-xl bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600" 
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
