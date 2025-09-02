import { motion } from "framer-motion";
import { Calendar, MapPin, BookOpen } from "lucide-react";

const schoolTimeline = [
  {
    id: 1,
    title: "Master Fiabilité et Sécurité Informatique",
    school: "Université d’Aix-Marseille - Double diplôme fiabilisée SecNumEdu par l'ANSSI",
    location: "Marseille, France",
    period: "Sept. 2025 – 2026",
    description: "Cours : Cybersécurité, cryptographie, sécurité des systèmes, pentesting, RGPD, ISO 27001",
    color: "from-blue-500 to-purple-500",
  },
  {
    id: 2,
    title: "Cycle Ingénieur en Informatique",
    school: "École Polytechnique Universitaire de Marseille",
    location: "Marseille, France",
    period: "Sept. 2022 – 2025",
    description: "Cours : DevOps, cryptographie, POO, bases de données, virtualisation, mathématiques appliquées à l’IA",
    color: "from-green-500 to-teal-500",
  },
  {
    id: 3,
    title: "DUT Génie Électrique et Informatique Industrielle",
    school: "Institut Universitaire Technologique d’Aix-Marseille",
    location: "Marseille, France",
    period: "Sept. 2020 – 2022",
    description: "Cours : Réseaux, programmation (C, C++), électronique",
    color: "from-yellow-400 to-orange-500",
  },
  {
    id: 4,
    title: "Baccalauréat Scientifique",
    school: "Lycée Marcel Pagnol",
    location: "Marseille, France",
    period: "2018 – 2020",
    description: "Mention Bien, spécialité Mathématiques et Sciences de l’Ingénieur",
    color: "from-red-500 to-pink-500",
  },
];

export function ParcoursScolaireSection() {
  const titleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section id="parcours" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-max mx-auto">
        {/* Titre */}
        <motion.div
          className="text-center mb-16"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" variants={titleVariants}>
            Mon <span className="text-gradient-primary">Parcours Scolaire</span>
          </motion.h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Du plus récent au plus ancien, découvrez mon parcours académique
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {schoolTimeline.map((item, idx) => (
              <div
                key={item.id}
                className={`relative flex flex-col md:flex-row items-center ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Point timeline */}
                <div className="absolute left-4 md:left-1/2 w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transform -translate-x-1/2 z-10 shadow-lg">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-ping opacity-20" />
                </div>

                {/* Carte */}
                <div className="w-full md:w-5/12 relative flex-shrink-0">
                  {/* Halo coloré */}
                  <div
                    className={`absolute inset-0 rounded-xl blur-3xl opacity-30 bg-gradient-to-r ${item.color} -z-10`}
                  />
                  <motion.div
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.2 }}
                  >
                    <div className="mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-white" />
                      <span className="px-2 py-1 rounded-full text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600">
                        Études
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                    <h4 className="text-lg font-semibold text-gradient-primary mb-3">{item.school}</h4>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {item.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {item.location}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                  </motion.div>
                </div>

                <div className="hidden md:block w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}