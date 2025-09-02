import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const professionalTimeline = [
  {
    id: 1,
    title: "Auditeur Pentester Jenkins",
    company: "À venir",
    location: "Suisse",
    period: "Janvier – Mars 2026",
    type: "Projet Scolaire",
    description: "Pentesteur à la recherche de failles, audits de plugins Jenkins.\nFormations aux vulnérabilités sur Jenkins (XSS, CSRF).",
    technologies: ["Jenkins", "Pentesting", "Sécurité"],
    achievements: ["Préparation aux audits de sécurité Jenkins"],
    color: "from-purple-400 to-yellow-500",
  },
  {
    id: 2,
    title: "Assistant RSSI",
    company: "Métropole Aix-Marseille-Provence",
    location: "Marseille, France",
    period: "Mai 2025 – Juil. 2025",
    type: "Stage",
    description: "Assistance au RSSI : rédaction du référentiel sécurité, audits organisationnels et techniques, analyses de risque, homolgation de projets, formation utilisateurs.",
    technologies: ["ISO 27001", "Gestion SSI", "Audits"],
    achievements: ["Participation à la sécurisation des projets numériques"],
    color: "from-green-500 to-teal-500",
  },
  {
    id: 3,
    title: "Caissier",
    company: "TotalEnergies",
    location: "Marseille, France",
    period: "Juin 2024 – Fév. 2025",
    type: "Job étudiant",
    description: "Accueil et encaissement des clients, gestion des flux, service client.",
    technologies: [],
    achievements: ["Fiabilité et rigueur dans le service client"],
    color: "from-yellow-400 to-orange-500",
  },
  {
    id: 4,
    title: "Responsable de Raccordement",
    company: "Enedis",
    location: "Aix-en-Provence, France",
    period: "Janv. 2024 – Juin 2024",
    type: "Stage",
    description: "Interlocuteur raccordement, études techniques complexes, conception sécurisée pour interventions électriques/informatiques.",
    technologies: ["Réseaux", "Sécurité électrique"],
    achievements: ["Assurer la sécurité et la conformité des raccordements"],
    color: "from-green-500 to-teal-500",
  },
  {
    id: 5,
    title: "Préparateur de commande",
    company: "Auchan Retail",
    location: "Marseille, France",
    period: "Oct. 2023 – Mar. 2024",
    type: "Job étudiant",
    description: "Préparation des commandes clients et gestion des stocks.",
    technologies: [],
    achievements: ["Respect des délais et qualité des préparations"],
    color: "from-yellow-500 to-red-500",
  },
  {
    id: 6,
    title: "Collecteur de colis",
    company: "La Poste Groupe",
    location: "Marseille, France",
    period: "Mai 2023 – Sep. 2023",
    type: "Job d'été",
    description: "Collecte et tri de colis, respect des délais de livraison.",
    technologies: [],
    achievements: ["Fiabilité et ponctualité"],
    color: "from-yellow-500 to-red-500",
  },
  {
    id: 7,
    title: "Employé magasin",
    company: "Groupe Casino",
    location: "Marseille, France",
    period: "Oct. 2022 – Août 2023",
    type: "Job étudiant",
    description: "Accueil clients, gestion des rayons et approvisionnement.",
    technologies: [],
    achievements: ["Organisation et réactivité en magasin"],
    color: "from-yellow-500 to-red-500",
  },
  {
    id: 8,
    title: "Équipier Polyvalent Formateur",
    company: "McDonald's",
    location: "Marseille, France",
    period: "Oct. 2020 – Sep. 2022",
    type: "Job étudiant",
    description: "Formation des nouveaux équipiers, service client, respect des standards McDonald's.",
    technologies: [],
    achievements: ["Capacité de formation et gestion d'équipe"],
    color: "from-yellow-500 to-red-500",
  },
];

export function ProfessionalSection() {
  const titleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section id="experience" className="section-padding bg-white dark:bg-gray-900">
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
            Mon <span className="text-gradient-primary">Parcours Professionnel</span>
          </motion.h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Du plus récent au moins récent, découvrez mon expérience professionnelle
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {professionalTimeline.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col`}
              >
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transform md:-translate-x-1/2 z-10 shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-ping opacity-20" />
                </div>

                <div className={`w-full md:w-5/12 flex-shrink-0 ${index % 2 === 0 ? "md:text-right md:ml-5" : "md:text-left md:mr-5"}`}>
                  <div className="card-hover bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700 w-full">
                    <div className={`mb-4 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${exp.color} text-white mb-3`}>
                        <Briefcase className="w-4 h-4 mr-2" />
                        {exp.type}
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h3>
                      <h4 className="text-lg font-semibold text-gradient-primary mb-3">{exp.company}</h4>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                        <div className="flex items-center gap-1"><Calendar className="w-4 h-4" />{exp.period}</div>
                        <div className="flex items-center gap-1"><MapPin className="w-4 h-4" />{exp.location}</div>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{exp.description}</p>
                    {exp.technologies.length > 0 && (
                      <div className="mb-4">
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Technologies utilisées :</h5>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="skill-badge">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {exp.achievements.length > 0 && (
                      <div>
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Réalisations clés :</h5>
                        <ul className="space-y-1">
                          {exp.achievements.map((ach, idx) => (
                            <li key={idx} className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                              <span className="text-green-500 mr-2 mt-1">•</span>{ach}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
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