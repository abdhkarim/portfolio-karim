import { motion } from 'framer-motion';
import { ExternalLink, Play, Github } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Outil de pentesting web',
    category: 'Cybersecurity',
    description: 'Développement d’outils de tests d’intrusion pour applications web.',
    longDescription: 'Création et centralisation de plusieurs scripts de pentest en Python pour automatiser les diagnostics des applications web.',
    image: '/pentest.png',
    technologies: ['Python', 'Burp Suite'],
    features: ['Automatisation des tests', 'Centralisation des scripts', 'Audit web'],
    links: {
      github: '', // Ajouter le lien si disponible
    },
    status: '2024 – Présent',
    color: 'from-red-500 to-pink-600',
  },
  {
    id: 2,
    title: 'Supervision de la navigation Internet des serveurs',
    category: 'Cybersecurity',
    description: 'Analyse proactive des adresses IP suspectes et blocage automatique.',
    longDescription: 'Analyse via ELK Stack, Shodan.io et Qualys pour identifier les hôtes malveillants connus. Blocage proactif de 95% des IP suspectes par mise à jour automatisée des règles de pare-feu.',
    image: '/elk.png',
    technologies: ['ELK Stack', 'Shodan.io', 'Qualys', 'iptables'],
    features: ['Surveillance réseau', 'Blocage automatique', 'Détection proactive'],
    links: {
      github: '', // Ajouter le lien si disponible
    },
    status: '2025',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    title: 'Honeypot Réseau',
    category: 'Cloud',
    description: 'Déploiement d’un honeypot sur AWS pour détecter les activités malveillantes.',
    longDescription: 'Configuration d’une instance EC2 avec VPC et Security Groups. Intégration d’AWS GuardDuty pour l’analyse comportementale et la détection d’attaques (scans, tentatives SSH, exfiltration).',
    image: '/honeypot.png',
    technologies: ['AWS Free Tier', 'VPC', 'EC2', 'Security Groups', 'CloudWatch', 'GuardDuty'],
    features: ['Détection d’intrusions', 'Analyse comportementale', 'Alertes automatisées'],
    links: {
      github: '', // Ajouter le lien si disponible
    },
    status: '2024',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 4,
    title: 'Application mobile de géolocalisation',
    category: 'Frontend',
    description: 'Application pour suivre la géolocalisation de la famille.',
    longDescription: 'Conception d’une application mobile avec fonctionnalités de sécurité avancées : chiffrement des données sensibles et requêtes sécurisées pour contrer les injections.',
    image: '/mobileapp.png',
    technologies: ['React Native', 'Firebase', 'Encryption'],
    features: ['Géolocalisation', 'Sécurité des données', 'Interface mobile intuitive'],
    links: {
      github: '', // Ajouter le lien si disponible
    },
    status: '2025',
    color: 'from-purple-500 to-blue-600',
  },
  {
    id: 5,
    title: 'Portfolio Personnel',
    category: 'Frontend',
    description: 'Mon site portfolio moderne et responsive.',
    longDescription: 'Développement de mon portfolio avec React, Tailwind et Framer Motion. Intègre mes expériences, mes compétences et mes projets avec un design animé et moderne.',
    image: '/portfolio.png',
    technologies: ['React', 'Tailwind', 'Framer Motion', 'Vite'],
    features: ['Responsive', 'Animations', 'Dark Mode'],
    links: {
      github: 'https://github.com/abdhkarim/portfolio',
      demo: 'https://portfolio-karim.vercel.app',
    },
    status: 'En ligne',
    color: 'from-purple-500 to-blue-600'
  }
];

const categories = ['Tous', 'Cloud', 'DevOps', 'Cybersecurity', 'Frontend'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const filteredProjects = selectedCategory === 'Tous' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="projects" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-800/20">
      <div className="container-max mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            variants={itemVariants}
          >
            Mes <span className="text-gradient-primary">Projets</span>
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8"
            variants={itemVariants}
          >
            Découvrez une sélection de mes réalisations récentes en <strong>Cloud</strong>, <strong>DevOps</strong>, <strong>Cybersécurité</strong> et <strong>Frontend</strong>.
          </motion.p>

          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap justify-center gap-3"
            variants={itemVariants}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-900/50 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-900/80'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={selectedCategory}
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              className="card-hover bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-xl overflow-hidden group"
              variants={cardVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-20">
                    {project.category === 'Frontend' && '🎨'}
                    {project.category === 'Backend' && '⚙️'}
                    {project.category === 'Full-Stack' && '🚀'}
                    {project.category === 'Mobile' && '📱'}
                    {project.category === 'IA' && '🤖'}
                  </div>
                </div>
                
                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.color} text-white`}>
                    {project.status}
                  </span>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  {project.links.demo && (
                    <motion.a
                      href={project.links.demo}
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Play className="w-5 h-5 text-white" />
                    </motion.a>
                  )}
                  {project.links.github && (
                    <motion.a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Github className="w-5 h-5 text-white" />
                    </motion.a>
                  )}
                  <motion.button
                    onClick={() => {/* Placeholder for project details */}}
                    className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-gradient-primary transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 transition-all duration-300">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Stats */}
                
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
{/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-8 border border-blue-500/20"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4">
              Curieux de voir plus de projets ?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Retrouvez l’ensemble de mes réalisations sur mon GitHub !
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://github.com/abdhkarim"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Voir mon GitHub
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
