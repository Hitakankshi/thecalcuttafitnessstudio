import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star, Users, Award, Dumbbell } from 'lucide-react';
import { GYM_INFO, MEMBERSHIP_PLANS } from '../constants';
import SplitText from '../components/SplitText';
import CountUp from '../components/CountUp';

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    {/* Video Background Placeholder */}
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-black/80 z-10" />
      <img 
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
        alt="Gym Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>

    <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <SplitText
          tag="h1"
          className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight"
          textAlign="center"
          delay={40}
        >
          THE <span className="text-gold">CALCUTTA</span> <br />
          FITNESS STUDIO
        </SplitText>
        <p className="text-xl md:text-2xl text-white/80 mb-10 font-light tracking-widest uppercase">
          {GYM_INFO.tagline}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <Link to="/auth" className="btn-gold block w-full">
              Join Now
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <Link to="/contact" className="btn-outline block w-full">
              Book Free Trial
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 animate-bounce"
    >
      <ArrowRight size={32} className="rotate-90" />
    </motion.div>
  </section>
);

const Stats = () => (
  <section className="py-20 bg-dark-gray border-y border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {[
          { label: 'Happy Members', value: 500, suffix: '+', icon: Users },
          { label: 'Expert Trainers', value: 15, suffix: '+', icon: Award },
          { label: 'Modern Equipments', value: 100, suffix: '+', icon: Dumbbell },
          { label: 'Reviews', value: 5.0, suffix: ' ⭐', icon: Star },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <stat.icon className="mx-auto text-gold mb-4" size={32} />
            <div className="text-3xl font-bold text-white mb-1">
              <CountUp to={stat.value} duration={2} />
              {stat.suffix}
            </div>
            <div className="text-sm text-white/50 uppercase tracking-widest">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-24 bg-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h2 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Why Choose Us</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white">Premium Gym Experience</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: 'Modern Equipment',
            desc: 'State-of-the-art fitness machines and free weights for all your workout needs.',
            img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop'
          },
          {
            title: 'Professional Trainers',
            desc: 'Certified experts to guide you through your fitness journey with personalized plans.',
            img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop'
          },
          {
            title: 'Luxury Ambience',
            desc: 'Spacious, clean, and motivating environment designed for high-performance training.',
            img: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2070&auto=format&fit=crop'
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="card-premium overflow-hidden group"
          >
            <div className="h-48 -mx-6 -mt-6 mb-6 overflow-hidden">
              <img 
                src={feature.img} 
                alt={feature.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
            <p className="text-white/60 text-sm leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const MembershipPreview = () => (
  <section className="py-24 bg-dark-gray">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h2 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Pricing</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white">Membership Plans</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MEMBERSHIP_PLANS.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`card-premium relative ${i === 1 ? 'border-gold/50 scale-105 z-10' : ''}`}
          >
            {i === 1 && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                Most Popular
              </div>
            )}
            <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
            <div className="text-4xl font-bold text-gold mb-8">{plan.price}</div>
            <ul className="space-y-4 mb-10">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-center space-x-3 text-white/70 text-sm">
                  <CheckCircle2 size={18} className="text-gold" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link to="/membership" className={`block w-full text-center py-3 rounded-full font-bold transition-all ${
              i === 1 ? 'bg-gold text-white hover:bg-black' : 'border border-white/20 text-white hover:border-gold hover:text-gold'
            }`}>
              Select Plan
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <div className="bg-black">
      <Hero />
      <Stats />
      <Features />
      <MembershipPreview />
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
            alt="CTA Background" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to Transform Your Life?</h2>
          <p className="text-xl text-white/70 mb-12">Join the best fitness community in Howrah today and start your journey towards a healthier you.</p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/auth" className="btn-gold text-lg px-12 py-4">
              Get Started Now
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
