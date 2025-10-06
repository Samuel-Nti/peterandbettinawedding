import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <Heart className="w-12 h-12 mx-auto mb-4 text-rose-400" />
          <h2 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">
            Our Story
          </h2>
          <div className="w-24 h-1 bg-rose-400 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80"
                alt="Couple together"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-xl max-w-xs">
                <p className="font-serif text-2xl text-rose-500">First Meeting</p>
                <p className="text-gray-600">Spring 2020</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="font-serif text-3xl text-gray-800 mb-4">How We Met</h3>
            <p className="text-gray-600 leading-relaxed">
              Our story began on a beautiful spring day at a mutual friend's art gallery opening.
              Sarah was admiring a sunset painting when Michael walked up and said it reminded him
              of the view from his favorite coffee shop.
            </p>
            <p className="text-gray-600 leading-relaxed">
              That casual conversation turned into a three-hour discussion about art, travel, and dreams.
              By the end of the evening, we both knew something special had started.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 order-2 md:order-1"
          >
            <h3 className="font-serif text-3xl text-gray-800 mb-4">The Proposal</h3>
            <p className="text-gray-600 leading-relaxed">
              Two years later, Michael planned a surprise trip back to that same coffee shop with
              the beautiful sunset view. As the sky turned shades of pink and gold, he got down
              on one knee.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With tears of joy, Sarah said yes! It was the perfect moment in the perfect place,
              where our journey together truly began. Now we can't wait to start our forever.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80"
                alt="Proposal moment"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -top-6 -left-6 bg-white p-6 rounded-lg shadow-xl max-w-xs">
                <p className="font-serif text-2xl text-rose-500">She Said Yes!</p>
                <p className="text-gray-600">Summer 2024</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...fadeInUp}
          className="text-center bg-white rounded-2xl shadow-xl p-12 max-w-3xl mx-auto"
        >
          <p className="font-serif text-2xl md:text-3xl text-gray-700 italic leading-relaxed">
            "Two souls with but a single thought, two hearts that beat as one."
          </p>
          <p className="text-rose-500 mt-4 font-medium">— Friedrich Halm</p>
        </motion.div>
      </div>
    </section>
  );
}
