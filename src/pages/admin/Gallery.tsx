import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  X, 
  Loader2,
  Tag,
  Link as LinkIcon
} from 'lucide-react';
import { 
  collection, 
  getDocs, 
  addDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../../firebase';
import { toast } from 'sonner';

interface GalleryItem {
  id: string;
  url: string;
  category: string;
  caption?: string;
  createdAt?: any;
  isDefault?: boolean;
}

const defaultPhotos = [
  { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop', category: 'Equipment' },
  { url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop', category: 'Workout' },
  { url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop', category: 'Training' },
  { url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2070&auto=format&fit=crop', category: 'Ambience' },
  { url: 'https://images.unsplash.com/photo-1574673130244-c747e9d80461?q=80&w=2070&auto=format&fit=crop', category: 'Interior' },
  { url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop', category: 'Community' },
  { url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop', category: 'Yoga' },
  { url: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=1974&auto=format&fit=crop', category: 'Strength' },
  { url: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?q=80&w=1974&auto=format&fit=crop', category: 'Cardio' }
];

export default function AdminGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState('Workout');
  const [newCaption, setNewCaption] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const categories = ['Workout', 'Equipment', 'Training', 'Ambience', 'Interior', 'Community', 'Yoga', 'Strength', 'Cardio'];

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      const fetchedItems = snap.docs.map(d => ({ id: d.id, ...d.data() } as GalleryItem));
      
      if (fetchedItems.length === 0) {
        setItems(defaultPhotos.map((p, i) => ({ ...p, id: `default-${i}`, isDefault: true })));
      } else {
        setItems(fetchedItems);
      }
    } catch (error) {
      console.error('Error fetching gallery:', error);
      toast.error('Failed to load gallery');
      setItems(defaultPhotos.map((p, i) => ({ ...p, id: `default-${i}`, isDefault: true })));
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'gallery'), {
        url: newUrl,
        category: newCategory,
        caption: newCaption,
        createdAt: serverTimestamp()
      });
      toast.success('Image added to gallery');
      setNewUrl('');
      setNewCaption('');
      setIsAdding(false);
      fetchGallery();
    } catch (error) {
      console.error('Error adding image:', error);
      toast.error('Failed to add image');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;

    try {
      await deleteDoc(doc(db, 'gallery', id));
      toast.success('Image deleted');
      setItems(items.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting image:', error);
      toast.error('Failed to delete image');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-10 h-10 text-gold animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Gallery Management</h2>
          <p className="text-white/40 text-sm">Manage the images displayed on the website gallery</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="btn-gold flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Image</span>
        </button>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg card-premium p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white">Add New Image</h3>
                <button onClick={() => setIsAdding(false)} className="text-white/40 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAdd} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2 flex items-center space-x-2">
                    <LinkIcon size={16} className="text-gold" />
                    <span>Image URL</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-all"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2 flex items-center space-x-2">
                    <Tag size={16} className="text-gold" />
                    <span>Category</span>
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-all"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Caption (Optional)</label>
                  <input
                    type="text"
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-all"
                    placeholder="Studio interior view"
                  />
                </div>

                {newUrl && (
                  <div className="aspect-video rounded-xl overflow-hidden border border-white/10">
                    <img 
                      src={newUrl} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/400x225?text=Invalid+Image+URL')}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-gold flex items-center justify-center space-x-2"
                >
                  {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Add to Gallery</span>}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-white/5"
          >
            <img 
              src={item.url} 
              alt={item.caption} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-widest">
                    {item.isDefault ? 'System Default' : item.category}
                  </span>
                  {item.caption && <p className="text-white text-sm font-medium mt-1">{item.caption}</p>}
                </div>
                {!item.isDefault && (
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>
            {item.isDefault && (
              <div className="absolute top-4 left-4">
                <span className="bg-black/60 backdrop-blur-md text-white/60 text-[8px] font-bold px-2 py-1 rounded uppercase tracking-widest border border-white/10">
                  Default
                </span>
              </div>
            )}
          </motion.div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
            <ImageIcon className="text-white/10 mb-4" size={48} />
            <p className="text-white/40">No images in gallery yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
