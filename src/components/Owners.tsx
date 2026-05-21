import { motion } from 'motion/react';
import { Phone, Mail, Camera } from 'lucide-react';
import { OWNERS } from '../constants';

export default function Owners() {
  return (
    <section id="owners" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-pale-blue px-4 py-2 rounded-full shadow-sm border border-sky-blue"
          >
            <span className="w-2 h-2 bg-rich-blue rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest text-rich-blue">Meet the Owners</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-navy italic">Approachable Owners, <br />Personal Care</h2>
          <p className="text-muted-text max-w-2xl leading-relaxed text-lg font-medium">
            We’re two local business owners who believe in honest work and building lasting relationships with our neighbors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {OWNERS.map((owner, index) => (
            <motion.div
              key={owner.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-pale-blue/30 border border-sky-blue/30 rounded-[3rem] p-10 space-y-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-32 h-32 bg-sky-blue rounded-[2.5rem] flex items-center justify-center text-rich-blue shadow-inner relative group border-[8px] border-white">
                <span className="text-4xl font-display font-black italic">{owner.name[0]}</span>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gold rounded-xl flex items-center justify-center text-navy shadow-lg">
                   <Camera size={20} />
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold text-navy">{owner.name}</h3>
                <p className="text-rich-blue font-bold text-xs uppercase tracking-widest">{owner.role}</p>
              </div>

              <div className="w-full space-y-3">
                <a 
                  href={`tel:${owner.phoneUrl}`}
                  className="flex items-center justify-center gap-3 w-full py-4 bg-white rounded-2xl border border-sky-blue text-navy font-bold text-sm hover:bg-sky-blue/20 transition-colors shadow-sm"
                >
                  <Phone size={18} className="text-rich-blue" />
                  {owner.phone}
                </a>
                <a 
                  href={`mailto:${owner.email}`}
                  className="flex items-center justify-center gap-3 w-full py-4 bg-white rounded-2xl border border-sky-blue text-navy font-bold text-sm hover:bg-sky-blue/20 transition-colors shadow-sm"
                >
                  <Mail size={18} className="text-rich-blue" />
                  {owner.email}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
