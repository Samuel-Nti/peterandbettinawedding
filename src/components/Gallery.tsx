import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Upload, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import image1 from  '../assets/image1.jpg';
import image2 from  '../assets/image2.jpg';
import image3 from  '../assets/image3.jpg';
import image4 from  '../assets/image4.jpg';
import image5 from  '../assets/image5.jpg';
import image6 from  '../assets/image6.jpg';

interface Photo {
  id: string;
  image_url: string;
  guest_name: string;
  caption: string;
  created_at: string;
}

const COUPLE_PHOTOS = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  
];

export default function Gallery() {
  const [guestPhotos, setGuestPhotos] = useState<Photo[]>([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  useEffect(() => {
    fetchGuestPhotos();
  }, []);

  const fetchGuestPhotos = async () => {
    try {
      const { data, error } = await supabase
        .from('photo_uploads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setGuestPhotos(data || []);
    } catch (error) {
      console.error('Error fetching photos:', error);
    }
  };

  const handleImageUrlChange = (url: string) => {
    setImageUrl(url);
    setImagePreview(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !imageUrl) return;

    setUploading(true);
    try {
      const { error } = await supabase.from('photo_uploads').insert({
        guest_name: guestName,
        image_url: imageUrl,
        caption: caption,
      });

      if (error) throw error;

      setUploadSuccess(true);
      setGuestName('');
      setCaption('');
      setImageUrl('');
      setImagePreview('');

      await fetchGuestPhotos();

      setTimeout(() => {
        setUploadSuccess(false);
        setShowUploadForm(false);
      }, 2000);
    } catch (error) {
      console.error('Error uploading photo:', error);
      alert('Failed to upload photo. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <section id="gallery" className="py-20 px-4 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Camera className="w-12 h-12 mx-auto mb-4 text-rose-400" />
          <h2 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">Gallery</h2>
          <div className="w-24 h-1 bg-rose-400 mx-auto mb-6" />
          <button
            onClick={() => setShowUploadForm(true)}
            className="inline-flex items-center gap-2 bg-rose-400 hover:bg-rose-500 text-white px-6 py-3 rounded-full transition-colors shadow-lg"
          >
            <Upload className="w-5 h-5" />
            Share Your Photos
          </button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {COUPLE_PHOTOS.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-lg shadow-lg aspect-square"
            >
              <img
                src={photo}
                alt={`Couple photo ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {guestPhotos.length > 0 && (
          <div>
            <h3 className="font-serif text-3xl text-gray-800 mb-8 text-center">
              Guest Photos
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {guestPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative group overflow-hidden rounded-lg shadow-lg aspect-square bg-gray-100"
                >
                  <img
                    src={photo.image_url}
                    alt={photo.caption || 'Guest photo'}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <p className="font-medium">{photo.guest_name}</p>
                      {photo.caption && (
                        <p className="text-sm text-gray-200">{photo.caption}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {showUploadForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative"
            >
              <button
                onClick={() => setShowUploadForm(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>

              <h3 className="font-serif text-3xl text-gray-800 mb-6">
                Share Your Photo
              </h3>

              {uploadSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-green-500"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <p className="text-lg font-medium text-gray-800">
                    Photo uploaded successfully!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Your Name *</label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Photo URL *</label>
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => handleImageUrlChange(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                      placeholder="https://example.com/photo.jpg"
                    />
                  </div>

                  {imagePreview && (
                    <div className="relative aspect-square rounded-lg overflow-hidden">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-gray-700 mb-2">Caption (Optional)</label>
                    <textarea
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                      placeholder="Add a caption..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={uploading}
                    className="w-full bg-rose-400 hover:bg-rose-500 text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? 'Uploading...' : 'Upload Photo'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
