import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Mail, Phone, Globe as Linkedin, Code2 as Github } from 'lucide-react';

const Contact = () => {
  const { data } = usePortfolio();
  const contact = data?.contact;

  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto w-full relative">
      <div className="absolute bottom-40 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4">Get In Touch</h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col gap-10">
          <div>
            <h3 className="text-3xl font-black mb-4">Let's talk about everything!</h3>
            <p className="opacity-70 text-lg leading-relaxed max-w-md font-medium">
              Feel free to reach out to me for any questions, collaboration opportunities, or just to say hi! I'm always open to discussing new projects.
            </p>
          </div>
          
          <div className="flex flex-col gap-6">
            <a href={`mailto:${contact?.email}`} className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-primary/30 group-hover:scale-110">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm opacity-50 font-bold uppercase tracking-wider mb-1">Email</p>
                <p className="font-bold text-lg">{contact?.email}</p>
              </div>
            </a>
            <a href={`tel:${contact?.mobile}`} className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-primary/30 group-hover:scale-110">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm opacity-50 font-bold uppercase tracking-wider mb-1">Phone</p>
                <p className="font-bold text-lg">{contact?.mobile}</p>
              </div>
            </a>
            <a href={`https://${contact?.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-primary/30 group-hover:scale-110">
                <Linkedin size={24} />
              </div>
              <div>
                <p className="text-sm opacity-50 font-bold uppercase tracking-wider mb-1">LinkedIn</p>
                <p className="font-bold text-lg group-hover:text-primary transition-colors">{contact?.linkedin}</p>
              </div>
            </a>
            <a href={`https://${contact?.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-primary/30 group-hover:scale-110">
                <Github size={24} />
              </div>
              <div>
                <p className="text-sm opacity-50 font-bold uppercase tracking-wider mb-1">GitHub</p>
                <p className="font-bold text-lg group-hover:text-primary transition-colors">{contact?.github}</p>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.form 
          action={`https://formsubmit.co/${contact?.email}`}
          method="POST"
          initial={{ opacity: 0, x: 30 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }}
          className="glass p-10 rounded-3xl flex flex-col gap-6 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          
          <input type="hidden" name="_captcha" value="false" />
          <input type="text" name="_honey" style={{ display: 'none' }} />
          
          <div className="flex flex-col gap-2 relative z-10">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Name</label>
            <input name="name" required type="text" placeholder="John Doe" className="w-full bg-[var(--bg-color)]/70 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" />
          </div>
          <div className="flex flex-col gap-2 relative z-10">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Email</label>
            <input name="email" required type="email" placeholder="john@example.com" className="w-full bg-[var(--bg-color)]/70 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" />
          </div>
          <div className="flex flex-col gap-2 relative z-10 mb-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Message</label>
            <textarea name="message" required rows="4" placeholder="How can we help each other?" className="w-full bg-[var(--bg-color)]/70 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium resize-none backdrop-blur-md" />
          </div>
          <button type="submit" className="w-full py-5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] transition-all relative z-10">
            Send Message 🚀
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
