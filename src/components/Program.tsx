import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Download } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ProgramItem {
  id: string;
  time: string;
  activity: string;
  location: string;
  description: string;
  order_index: number;
}

export default function Program() {
  const [programItems, setProgramItems] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgram();
  }, []);

  const fetchProgram = async () => {
    try {
      const { data, error } = await supabase
        .from('wedding_program')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setProgramItems(data || []);
    } catch (error) {
      console.error('Error fetching program:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    const content = programItems
      .map(item => `${item.time} - ${item.activity}\n${item.location}\n${item.description}\n`)
      .join('\n');

    const blob = new Blob([`WEDDING PROGRAM\nSarah & Michael\nDecember 20, 2025\n\n${content}`], {
      type: 'text/plain',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wedding-program.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500">Loading program...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="program" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Calendar className="w-12 h-12 mx-auto mb-4 text-rose-400" />
          <h2 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">
            Wedding Program
          </h2>
          <div className="w-24 h-1 bg-rose-400 mx-auto mb-6" />
          <button
            onClick={downloadPDF}
            className="inline-flex items-center gap-2 bg-rose-400 hover:bg-rose-500 text-white px-6 py-3 rounded-full transition-colors shadow-lg"
          >
            <Download className="w-5 h-5" />
            Download Program
          </button>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-200 via-rose-400 to-rose-200 transform md:-translate-x-1/2" />

          {programItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative mb-12 md:flex md:items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div
                  className={`ml-16 md:ml-0 bg-white rounded-lg shadow-lg p-6 border-l-4 border-rose-400 hover:shadow-xl transition-shadow ${
                    index % 2 === 0 ? 'md:text-right' : ''
                  }`}
                >
                  <div className="text-2xl font-bold text-rose-500 mb-2">
                    {item.time}
                  </div>
                  <h3 className="text-xl font-serif text-gray-800 mb-2">
                    {item.activity}
                  </h3>
                  {item.location && (
                    <div className={`flex items-center gap-2 text-gray-600 mb-2 ${
                      index % 2 === 0 ? 'md:justify-end' : ''
                    }`}>
                      <MapPin className="w-4 h-4" />
                      <span>{item.location}</span>
                    </div>
                  )}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-rose-400 rounded-full border-4 border-white shadow-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
