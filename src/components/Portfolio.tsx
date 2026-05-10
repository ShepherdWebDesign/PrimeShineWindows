import { motion } from 'motion/react';
import { PORTFOLIO_ITEMS } from '../constants';

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-pale-blue px-4 py-2 rounded-full shadow-sm border border-sky-blue"
          >
            <span className="w-2 h-2 bg-rich-blue rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest text-rich-blue">Our Work</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-navy italic">Toronto Shine Gallery</h2>
          <p className="text-muted-text max-w-2xl leading-relaxed text-lg font-medium">
            Take a look at some of the homes we’ve helped brighten across the GTA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[2.5rem] overflow-hidden shadow-xl border border-sky-blue/20"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-10">
                <p className="text-gold font-bold text-xs uppercase tracking-widest mb-2">{item.category}</p>
                <h3 className="text-white text-2xl font-display font-bold mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm font-medium">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
