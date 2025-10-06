import { motion } from 'framer-motion';
import { Users, Crown, Heart } from 'lucide-react';

export default function WeddingParty() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  const champagneToasters = [
    'Lawrence Tabi',
    'Derek Abbey',
    'Samuella Amoah',
    'Eric Lamptey',
    'Paul Brown',
    'Kezia Sanie',
    'Oliver Frimpong',
    'Sandra Boateng',
    'Mrs Araba Apau',
    'Kwame Prime',
  ];

  const functionaries = [
    {
      title: 'Officiating Clergy',
      name: 'Rev. Fr. Emmanuel Etim, SJ',
    },
    {
      title: 'Catechist',
      name: 'Mr. Desmond Kitsi',
    },
    {
      title: 'Lector',
      name: 'Goodnews Gawu',
    },
  ];

  const groomsmen = [
    { role: 'Bestman', name: 'Eric Kermah' },
    { role: 'Groomsman', name: 'Paul Brown' },
    { role: 'Groomsman', name: 'Paul Amanor' },
    { role: 'Groomsman', name: 'Victor Adehenu' },
    { role: 'Groomsman', name: 'Derek Abbey' },
    { role: 'Groomsman', name: 'Eric Lamptey' },
    { role: 'Groomsman', name: 'Kwame Prime' },
  ];

  const bridesmaids = [
    { role: 'Maid of Honor', name: 'Mavis Ackwerh' },
    { role: 'Bridesmaid', name: 'Sandra Boateng' },
    { role: 'Bridesmaid', name: 'Priscilla Boateng' },
    { role: 'Bridesmaid', name: 'Mrs Freda Gyasi' },
    { role: 'Bridesmaid', name: 'Dorothy Eviam' },
  ];

  const coordinatingTeam = [
    'Melchizedek Akuffo-Addo',
    'Mrs Ericatta Aniemeke',
    'Ernest Adonu',
    'Nii Addo',
    'Mrs Abigail Aboagye',
    'Sir Joe',
    'Jepthah Addai',
    'Prince Adu Mensah & Team',
  ];

  const giftTable = ['Eugenia Manorkie', 'Richeal Dovia', 'Edwina Narh'];

  return (
    <section id="party" className="py-20 px-4 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <Users className="w-12 h-12 mx-auto mb-4 text-rose-400" />
          <h2 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">
            Wedding Party
          </h2>
          <div className="w-24 h-1 bg-rose-400 mx-auto" />
        </motion.div>

        <motion.div {...fadeInUp} className="mb-16">
          <h3 className="font-serif text-3xl text-gray-800 mb-8 text-center">
            Functionaries
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {functionaries.map((person, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="w-8 h-8 text-rose-500" />
                </div>
                <p className="text-sm text-rose-500 font-medium mb-1">
                  {person.title}
                </p>
                <p className="text-gray-800 font-semibold">{person.name}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-3xl text-gray-800 mb-6 text-center">
              Groom's Party
            </h3>
            <div className="space-y-4">
              {groomsmen.map((person, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-lg shadow p-4 flex items-center gap-4 ${
                    person.role === 'Bestman'
                      ? 'border-2 border-rose-400'
                      : ''
                  }`}
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-lg">
                      {person.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-800 font-semibold">{person.name}</p>
                    <p className="text-sm text-gray-600">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-3xl text-gray-800 mb-6 text-center">
              Bride's Party
            </h3>
            <div className="space-y-4">
              {bridesmaids.map((person, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-lg shadow p-4 flex items-center gap-4 ${
                    person.role === 'Maid of Honor'
                      ? 'border-2 border-rose-400'
                      : ''
                  }`}
                >
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-rose-600 font-bold text-lg">
                      {person.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-800 font-semibold">{person.name}</p>
                    <p className="text-sm text-gray-600">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div {...fadeInUp} className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-rose-400" />
              <h4 className="font-serif text-2xl text-gray-800">Gift Table</h4>
            </div>
            <div className="space-y-2">
              {giftTable.map((name, index) => (
                <p key={index} className="text-gray-700">
                  {name}
                </p>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-rose-400" />
              <h4 className="font-serif text-2xl text-gray-800">MC</h4>
            </div>
            <p className="text-gray-700 font-semibold">Paul Amanor</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-rose-400" />
              <h4 className="font-serif text-2xl text-gray-800">Champagne Toast</h4>
            </div>
            <div className="space-y-1 text-sm">
              {champagneToasters.map((name, index) => (
                <p key={index} className="text-gray-700">
                  {name}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div {...fadeInUp} className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="font-serif text-3xl text-gray-800 mb-6 text-center">
            Coordinating Team
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {coordinatingTeam.map((name, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-rose-50 to-white rounded-lg p-4 text-center border border-rose-100"
              >
                <p className="text-gray-800">{name}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeInUp} className="mt-12 bg-gradient-to-r from-rose-100 to-rose-50 rounded-xl shadow-lg p-8">
          <h3 className="font-serif text-3xl text-gray-800 mb-6 text-center">
            In Attendance
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-center">
            <div className="bg-white rounded-lg p-6 shadow">
              <p className="text-gray-800 font-semibold text-lg">
                St. Ignatius of Loyola Main Choir
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <p className="text-gray-800 font-semibold text-lg">
                St. Ignatius of Loyola Ushers
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div {...fadeInUp} className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h3 className="font-serif text-3xl text-gray-800 mb-6 text-center">
            Collection of Memories
          </h3>
          <p className="text-gray-600 mb-6 text-center">
            Photo sessions with the following groups
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
            {[
              'Officiating Clergy and Catechist',
              'Parents of the Bride',
              'Parents of the Groom',
              'Parents of the Couple',
              "Groom's Siblings",
              "Groom's Family",
              'Both Families',
              "Bride's Family",
              "Bride's Siblings",
              'St. Ignatius of Loyola',
              'St. Thomas More & Fisher',
              'Staff of OmniBSIC',
              'Staff of Global Accelerex',
              'Staff of Telecel',
              'GIMPA Alumni',
              'KNUST Alumni',
              'Project Management Professionals (PMP)',
              'Legon Alumni',
              'Members of the Institute of Chartered Accountants',
              "St. Rose's Old Students",
              'Friends of the Bride',
              'Friends of the Groom',
            ].map((group, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-3 border border-gray-200"
              >
                <p className="text-gray-700">{group}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
