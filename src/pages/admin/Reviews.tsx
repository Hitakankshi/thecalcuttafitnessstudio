import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  Search, 
  Filter, 
  Trash2, 
  Quote, 
  ThumbsUp, 
  User,
  Calendar,
  MessageSquare,
  CheckCircle2
} from 'lucide-react';
import { collection, getDocs, query, orderBy, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { toast } from 'sonner';
import { Review } from '../../types';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number | 'all'>('all');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const snap = await getDocs(query(collection(db, 'reviews'), orderBy('createdAt', 'desc')));
      setReviews(snap.docs.map(d => ({ id: d.id, ...d.data() } as Review)));
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteDoc(doc(db, 'reviews', id));
        toast.success('Review deleted');
        fetchReviews();
      } catch (error) {
        toast.error('Error deleting review');
      }
    }
  };

  const filteredReviews = reviews.filter(r => {
    const matchesSearch = 
      r.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.comment?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRating = ratingFilter === 'all' || r.rating === ratingFilter;
    
    return matchesSearch && matchesRating;
  });

  if (loading && reviews.length === 0) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
          <input 
            type="text" 
            placeholder="Search by member name or comment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-white focus:border-gold outline-none transition-all"
          />
        </div>
        <div className="flex bg-black p-1 rounded-xl border border-white/10 overflow-x-auto">
          <button 
            onClick={() => setRatingFilter('all')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
              ratingFilter === 'all' ? 'bg-gold text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            All
          </button>
          {[5, 4, 3, 2, 1].map((r) => (
            <button 
              key={r}
              onClick={() => setRatingFilter(r)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all flex items-center space-x-1 whitespace-nowrap ${
                ratingFilter === r ? 'bg-gold text-white' : 'text-white/40 hover:text-white'
              }`}
            >
              <span>{r}</span>
              <Star size={10} fill="currentColor" />
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="card-premium relative group flex flex-col"
          >
            <Quote className="absolute top-6 right-6 text-gold/5 group-hover:text-gold/10 transition-colors" size={60} />
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex text-gold">
                {[...Array(5)].map((_, j) => (
                  <Star 
                    key={j} 
                    size={14} 
                    fill={j < review.rating ? "currentColor" : "none"} 
                    className={j < review.rating ? "" : "text-white/10"}
                  />
                ))}
              </div>
              <button 
                onClick={() => handleDelete(review.id!)}
                className="text-white/20 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <p className="text-white/70 text-sm mb-8 italic leading-relaxed flex-grow">"{review.comment}"</p>
            
            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold">
                  {review.userName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{review.userName}</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest flex items-center space-x-1">
                    <Calendar size={10} className="text-gold" />
                    <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-gold/60">
                <CheckCircle2 size={14} />
                <span className="text-[10px] uppercase tracking-widest">Verified</span>
              </div>
            </div>
          </motion.div>
        ))}
        {filteredReviews.length === 0 && (
          <div className="col-span-full py-20 text-center card-premium border-dashed">
            <p className="text-white/20 italic">No reviews found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
