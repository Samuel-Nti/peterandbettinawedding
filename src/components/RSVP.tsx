import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    numberOfGuests: 1,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from('rsvps').insert({
        name: formData.name,
        email: formData.email,
        number_of_guests: formData.numberOfGuests,
        message: formData.message,
      });

      if (error) throw error;

      setSubmitted(true);
      setFormData({ name: '', email: '', numberOfGuests: 1, message: '' });
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      alert('Failed to submit RSVP. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="py-20 px-4 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Heart className="w-12 h-12 mx-auto mb-4 text-rose-400" />
          <h2 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">RSVP</h2>
          <div className="w-24 h-1 bg-rose-400 mx-auto mb-6" />
          <p className="text-gray-600 text-lg">
            Please let us know if you can join us for our special day
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
        >
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="font-serif text-3xl text-gray-800 mb-4">
                Thank You!
              </h3>
              <p className="text-gray-600 mb-6">
                Your RSVP has been received. We can't wait to celebrate with you!
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-rose-500 hover:text-rose-600 font-medium"
              >
                Submit Another RSVP
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Number of Guests *
                </label>
                <select
                  value={formData.numberOfGuests}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      numberOfGuests: parseInt(e.target.value),
                    })
                  }
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message for the Couple
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all resize-none"
                  placeholder="Share your well wishes or dietary restrictions..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-rose-400 hover:bg-rose-500 text-white py-4 rounded-lg font-medium text-lg transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit RSVP'}
              </button>

              <p className="text-center text-sm text-gray-500">
                Please RSVP by October 6, 2025
              </p>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <h3 className="font-serif text-2xl text-gray-800 mb-4">Wedding Registry</h3>
          <p className="text-gray-600 mb-6">
            Your presence is the greatest gift, but if you wish to honor us with a gift,
            we've registered at the following stores:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.amazon.com/wedding/registry"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors"
            >
              Amazon Registry
            </a>
            <a
              href="https://www.crateandbarrel.com/gift-registry"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors"
            >
              Crate & Barrel
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
