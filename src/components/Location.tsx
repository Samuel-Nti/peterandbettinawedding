import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

export default function Location() {
  const venue = {
    name: 'Thorn Inn Restaurant',
    address: 'Sakumono',
    coordinates: { lat: 34.0736, lng: -118.4004 },
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${venue.coordinates.lat},${venue.coordinates.lng}`;

  return (
    <section id="location" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <MapPin className="w-12 h-12 mx-auto mb-4 text-rose-400" />
          <h2 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4"> Reception Location</h2>
          <div className="w-24 h-1 bg-rose-400 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-rose-50 to-white rounded-2xl shadow-xl p-8"
          >
            <h3 className="font-serif text-3xl text-gray-800 mb-4">{venue.name}</h3>
            <p className="text-gray-600 mb-6 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-rose-400 flex-shrink-0 mt-1" />
              <span>{venue.address}</span>
            </p>

            <div className="space-y-4 mb-8">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Reception</h4>
                <p className="text-gray-600">
                  Reception will be held at this beautiful venue.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Parking</h4>
                <p className="text-gray-600">
                  Complimentary valet parking is available for all guests.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Dress Code</h4>
                <p className="text-gray-600">Formal attire requested</p>
              </div>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-rose-400 hover:bg-rose-500 text-white px-6 py-3 rounded-full transition-colors shadow-lg"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl h-[500px]"
          >
           <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.633855094634!2d-0.06796279999999999!3d5.620954799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf87ca3360eb79%3A0xf80413be12b47dbe!2sThorn%20Valley%20Inn%2C%20Restaurant!5e0!3m2!1sen!2sgh!4v1759738194651!5m2!1sen!2sgh"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Wedding venue location"
/>

          </motion.div>
        </div>

        
      </div>
    </section>
  );
}
