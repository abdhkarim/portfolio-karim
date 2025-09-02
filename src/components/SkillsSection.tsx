import { motion } from "framer-motion";
import { Shield, Cloud, Network, Code2, Lock, Terminal, Infinity, ScanEye, Cat } from "lucide-react";

const skillCategories = [
  {
    title: "Cloud & Infrastructure",
    icon: Cloud,
    color: "from-blue-500 to-cyan-500",
    skills: ["AWS", "Azure", "Terraform", "CI/CD"],
  },
  {
    title: "Cybersécurité",
    icon: Shield,
    color: "from-red-500 to-pink-500",
    skills: ["Pentesting", "SIEM", "Firewalls Fortinet", "ISO 27001"],
  },
  {
    title: "Réseaux & Systèmes",
    icon: Network,
    color: "from-green-500 to-emerald-500",
    skills: ["Linux", "Cisco", "TCP/IP", "VPN", "Wireshark"],
  },
  {
    title: "DevOps & Automatisation",
    icon: Infinity,
    color: "from-orange-500 to-yellow-500",
    skills: ["Docker", "Kubernetes", "Ansible", "Jenkins"],
  },
  {
    title: "Programmation",
    icon: Code2,
    color: "from-purple-500 to-pink-500",
    skills: ["Python", "Java", "C/C++", "Bash / PowerShell"],
  },
];

const tools = [
  { name: "Nmap", icon: ScanEye, color: "text-blue-500" },
  { name: "Burp Suite", icon: Lock, color: "text-red-500" },
  { name: "Metasploit", icon: Terminal, color: "text-purple-500" },
  { name: "Hashcat", icon: Cat, color: "text-orange-500" },
  { name: "AWS", icon: Cloud, color: "text-yellow-500" },
  { name: "GCP", icon: Cloud, color: "text-red-400" },
  { name: "Wireshark", icon: Network, color: "text-green-500" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function SkillsSection() {
  return (
    <section id="skills" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-900/20">
      <div className="container-max mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" variants={itemVariants}>
            Mes <span className="text-gradient-primary">Compétences</span>
          </motion.h2>
          <motion.p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" variants={itemVariants}>
            Passionné par la cybersécurité et le cloud, je construis et sécurise des infrastructures tout en maîtrisant les réseaux, le DevOps et la programmation.
          </motion.p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="relative bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 text-center group overflow-hidden"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              {/* Halo animé */}
              <motion.div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.color} opacity-20 blur-3xl`}
                animate={{
                  x: [-20, 20, -15, 15, 0],
                  y: [-10, 10, -5, 5, 0],
                  scale: [1, 1.1, 1, 1.05, 1],
                }}
                transition={{
                  duration: 12 + index,
                  repeat: 1,
                  ease: "easeInOut",
                }}
              />
              {/* Icon */}
              <div className={`relative z-10 inline-flex p-4 rounded-xl bg-gradient-to-r ${category.color} mb-4 shadow-lg`}>
                <category.icon className="h-8 w-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="relative z-10 text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="relative z-10 space-y-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block mr-2 mb-2 px-3 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tools */}
        <motion.div className="text-center" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <motion.h3 className="text-2xl md:text-3xl font-bold mb-8" variants={itemVariants}>
            Outils & <span className="text-gradient-primary">Technologies</span>
          </motion.h3>

          <motion.div className="flex flex-wrap justify-center items-center gap-6" variants={itemVariants}>
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="group text-center"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-primary-500">
                  <tool.icon className={`h-12 w-12 mx-auto mb-3 ${tool.color} group-hover:scale-110 transition-transform duration-300`} />
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-300">{tool.name}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            className="text-center mt-20"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h3
              className="text-2xl md:text-3xl font-bold mb-8"
              variants={itemVariants}
            >
              Mes <span className="text-gradient-primary">Certifications</span>
            </motion.h3>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
              variants={containerVariants}
            >
              {[
                { name: "AWS Solutions Architect Associate", issuer: "Amazon Web Services", color: "text-yellow-500" },
                { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", color: "text-orange-500" },
                { name: "Cisco CCNA", issuer: "Cisco", color: "text-blue-500" },
                { name: "Fortinet NSE 1/2", issuer: "Fortinet", color: "text-red-500" },
                { name: "ISO 27001 Foundation", issuer: "PECB", color: "text-green-500" },
              ].map((cert, index) => (
                <motion.div
                  key={cert.name}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className={`text-lg font-semibold mb-2 ${cert.color}`}>
                    {cert.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {cert.issuer}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}