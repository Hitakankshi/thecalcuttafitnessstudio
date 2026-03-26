import { motion } from 'framer-motion';
import { Star, Quote, ThumbsUp } from 'lucide-react';

const reviews = [
  {
    name: "Saurav Ganguly",
    rating: 5,
    comment: "Really a nice place to workout, the gym has the best equipment. The trainers are very professional and helpful.",
    date: "2 weeks ago"
  },
  {
    name: "Anjali Roy",
    rating: 5,
    comment: "Very spacious gym with good environment and equipments. I love the vibe here, it's very motivating.",
    date: "1 month ago"
  },
  {
    name: "Vikram Singh",
    rating: 5,
    comment: "Very spacious gym and good ambience. The luxury feel is real and the equipment is top-notch.",
    date: "3 months ago"
  },
  {
    name: "Deepika Sen",
    rating: 5,
    comment: "Best gym in Howrah without a doubt. The personal training sessions are worth every penny.",
    date: "5 months ago"
  },
  {
    name: "Rajesh Kumar",
    rating: 5,
    comment: "Clean, hygienic and professional. The crowd is good and the equipment is well-maintained.",
    date: "6 months ago"
  }
];

export default function Reviews() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-32 pb-20 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Testimonials</h1>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">What Our Members Say</h2>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
            </div>
            <span className="text-2xl font-bold text-white">5.0</span>
          </div>
          <p className="text-white/40 text-sm uppercase tracking-widest">Based on 12 verified reviews</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="card-premium relative group"
            >
              <Quote className="absolute top-6 right-6 text-gold/10 group-hover:text-gold/20 transition-colors" size={60} />
              <div className="flex text-gold mb-4">
                {[...Array(review.rating)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
              </div>
              <p className="text-white/80 italic mb-8 leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <p className="text-white/40 text-xs">{review.date}</p>
                </div>
                <div className="flex items-center space-x-1 text-gold/60">
                  <ThumbsUp size={14} />
                  <span className="text-[10px] uppercase tracking-widest">Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">Share Your Experience</h3>
          <button className="btn-gold">Write a Review</button>
        </motion.div>
      </div>
    </motion.div>
  );
}
