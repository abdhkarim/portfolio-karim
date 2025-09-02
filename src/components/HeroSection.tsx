import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Download, Mail, Linkedin } from "lucide-react";
import Lottie from "lottie-react";
import DevFE from "@/assets/DevFE.json";

const contactLinks = [
  { name: "Email", href: "mailto:karimabdallah-pro@outlook.fr", color: "bg-green-500", icon: Mail },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/karim-abdallah/", color: "bg-blue-600", icon: Linkedin },
];

const platformLinks = [
  { name: "LeetCode", href: "https://leetcode.com/u/SCPrfb5h6N/", color: "bg-orange-500" },
  { name: "TryHackMe", href: "https://tryhackme.com/", color: "bg-green-700" },
  { name: "RootMe", href: "https://www.root-me.org/RealK-717338?lang=fr#ac62d64bca6cc0a7414cdc5939a27ef9", color: "bg-gray-600" },
];

export function HeroSection() {
  const [contactOpen, setContactOpen] = useState(false);

  const handleScrollToNext = () => {
    const element = document.querySelector("#skills");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Halos multicolores */}
      <motion.div className="absolute inset-0">
        <motion.div
          className="absolute w-[500px] h-[500px] bg-blue-400/30 blur-[120px] rounded-full -top-40 -left-40"
          animate={{ x: [-20, 20, -10], y: [-15, 15, -5] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] bg-yellow-400/30 blur-[120px] rounded-full top-20 right-40"
          animate={{ x: [10, -10, 15], y: [10, -15, 20] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[450px] h-[450px] bg-green-400/30 blur-[120px] rounded-full bottom-20 left-1/4"
          animate={{ x: [0, 20, -20], y: [0, -20, 20] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] bg-red-400/30 blur-[120px] rounded-full -bottom-32 right-10"
          animate={{ x: [-15, 15, -10], y: [20, -20, 10] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <div className="container-max mx-auto px-6 lg:px-12 relative z-10 flex flex-col justify-center items-center min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Texte */}
          <div className="text-center lg:text-left space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-primary"
            >
              Bienvenue sur mon site
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900 dark:text-white/80"
            >
              Étudiant à la recherche d’un stage de fin d'études
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Passionné par la <span className="font-semibold">cybersécurité, la sécurité des infrastructures</span> et le <span className="font-semibold">cloud computing</span>. 
              Je cherche un <span className="font-semibold">stage de 6 mois</span> pour approfondir mes compétences et contribuer à des projets concrets.
            </motion.p>

            {/* CTA */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center mt-6 relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {/* Bouton Me contacter avec popover */}
              <div className="relative inline-block">
                <button
                  onClick={() => setContactOpen(!contactOpen)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
                >
                  Me contacter
                  <Mail className="ml-2 h-5 w-5" />
                </button>

                <AnimatePresence>
                  {contactOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute mt-2 w-56 right-0 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-3 flex flex-col space-y-2 z-50"
                    >
                      {contactLinks.map(link => (
                        <a
                          key={link.name}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-4 py-2 rounded-lg text-white font-medium hover:brightness-125 transition-all duration-200 ${link.color} flex items-center`}
                        >
                          {link.icon && <link.icon className="w-5 h-5 mr-2" />}
                          {link.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Télécharger CV */}
              <a
                href="/cvKarimAbdallah.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 dark:text-blue-400 dark:border-blue-400 font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center"
              >
                Télécharger CV
                <Download className="ml-2 h-5 w-5" />
              </a>
            </motion.div>
          </div>

          {/* Lottie */}
          <motion.div
            className="flex justify-center lg:justify-end relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="w-72 md:w-96 lg:w-[420px] drop-shadow-xl relative z-10">
              <Lottie animationData={DevFE} loop={true} />
            </div>
          </motion.div>
        </div>

        {/* Plateformes */}
        <motion.div
          className="flex flex-col items-center justify-center space-y-6 mt-16 w-full text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
            Mes plateformes
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {platformLinks.map(platform => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative px-6 py-3 rounded-full font-semibold text-white shadow-lg ${platform.color} transition-all duration-300 hover:scale-110 hover:shadow-xl`}
              >
                {platform.name}
              </a>
            ))}
          </div>

          <motion.button
            onClick={handleScrollToNext}
            className="mt-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 flex flex-col items-center space-y-1"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-sm font-medium">Découvrir</span>
            <ArrowDown className="h-5 w-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}