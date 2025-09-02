import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const quickLinks = [
  { name: 'Accueil', href: '#home' },
  { name: 'Compétences', href: '#skills' },
  { name: 'Expériences', href: '#experience' },
  { name: 'Projets', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/abdhkarim', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/karimabd/', icon: Linkedin },
  { name: 'Email', href: 'mailto:karimabdallah-pro@outlook.fr', icon: Mail },
];

const resourceLinks = [
  { name: 'Polytech Marseille', href: 'https://polytech.univ-amu.fr/', label: 'École' },];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

return (
    <footer className="relative bg-gray-100 dark:bg-gray-800/30 border-t border-gray-200 dark:border-gray-700">
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="relative">
        <motion.div
          className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <motion.div className="lg:col-span-2" variants={itemVariants}>
              <motion.div className="flex items-center space-x-3 mb-6" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">KA</span>
                </div>
                <span className="text-2xl font-bold text-gradient-primary">
                  Karim Abdallah
                </span>
              </motion.div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed max-w-md">
                Ingénieur informatique et expert cloud/cybersécurité, passionné par l’optimisation de systèmes et la création d’infrastructures sécurisées et performantes.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-6">Navigation</h3>
              <div className="space-y-3">
                {quickLinks.map(link => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={e => {
                      e.preventDefault();
                      const el = document.querySelector(link.href);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 block py-1"
                    whileHover={{ scale: 1.05, x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>


            {/* Resources & Partners */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-6">Partenaires</h3>
              <div className="space-y-3">
                {resourceLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 hover:dark:text-white transition-colors duration-200 block py-1 group"
                    whileHover={{ scale: 1.05, x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="border-b border-transparent group-hover:border-current transition-all duration-200">
                      {link.name}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-500 ml-2">
                      {link.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact & Social */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-6">Contact</h3>
              
              <div className="space-y-4 mb-6">
                <motion.a
                  href="mailto:karimabdallah-pro@outlook.fr"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white transition-colors duration-200 block"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  karimabdallah-pro@outlook.fr
                </motion.a>
                <motion.p
                  className="text-gray-600 dark:text-gray-400"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  France, Remote
                </motion.p>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="p-3 bg-white dark:bg-gray-900/50 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white hover:bg-white dark:bg-gray-900/80 transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: index * 0.1,
                      type: 'spring',
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <motion.p
                className="text-gray-600 dark:text-gray-400 text-sm"
                variants={itemVariants}
              >
                © {new Date().getFullYear()} Karim Abdallah. Tous droits réservés.
              </motion.p>

              <div className="flex items-center space-x-6">
                <motion.a
                  href="/resources.html"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 hover:dark:text-white transition-colors duration-200 text-sm"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  Ressources
                </motion.a>
                <motion.a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white transition-colors duration-200 text-sm"
                  whileHover={{ scale: 1.05 }}
                  variants={itemVariants}
                >
                  Mentions légales
                </motion.a>
                <motion.a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white transition-colors duration-200 text-sm"
                  whileHover={{ scale: 1.05 }}
                  variants={itemVariants}
                >
                  Politique de confidentialité
                </motion.a>
                
                {/* Back to Top Button */}
                <motion.button
                  onClick={scrollToTop}
                  className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  variants={itemVariants}
                >
                  <ArrowUp className="w-4 h-4 group-hover:animate-bounce" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
