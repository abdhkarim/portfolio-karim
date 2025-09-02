import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { 
  Mail, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  MessageCircle,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'karimabdallah-pro@outlook.fr',
    href: 'mailto:karimabdallah-pro@outlook.fr',
    color: 'text-blue-500'
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: 'France, Remote',
    href: '#',
    color: 'text-purple-500'
  }
];

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/abdhkarim',
    color: 'hover:text-gray-900 dark:hover:text-white',
    bgColor: 'hover:bg-gray-100 dark:hover:bg-gray-800'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/karimabd/',
    color: 'hover:text-blue-600',
    bgColor: 'hover:bg-blue-50 dark:hover:bg-blue-900/20'
  }
];

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    if (!formRef.current) return;
    
    // Ajouter la date et l'heure actuelle au formulaire
    const timeInput = formRef.current.querySelector('input[name="time"]') as HTMLInputElement;
    if (timeInput) {
      const now = new Date();
      timeInput.value = now.toLocaleString('fr-FR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    }
    
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID, // Service ID depuis .env
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, // Template ID depuis .env
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY // Clé publique depuis .env
      );

      setSubmitStatus('success');
      formRef.current.reset(); // Reset le formulaire
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 3000);
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      setSubmitStatus('error');
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 3000);
    } finally {
      setIsSubmitting(false);
    }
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="contact" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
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
            Restons en <span className="text-gradient-primary">Contact</span>
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Une idée de projet ? Une question ? N'hésitez pas à me contacter, 
            je vous répondrai dans les plus brefs délais.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Single Card with Contact Info and Form */}
          <motion.div
            className="lg:col-span-5 bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side - Contact Information */}
              <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-8 lg:p-12 text-white">
                <motion.div variants={itemVariants}>
                  <h3 className="text-2xl font-bold mb-8">
                    Informations de contact
                  </h3>
                  
                  <div className="space-y-6 mb-8">
                    {contactInfo.map((info, index) => (
                      <motion.a
                        key={info.label}
                        href={info.href}
                        className="flex items-center p-4 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 group"
                        whileHover={{ scale: 1.02, x: 10 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                          <info.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="ml-4">
                          <p className="font-semibold text-white text-lg">{info.label}</p>
                          <p className="text-white/80 group-hover:text-white transition-colors duration-300">
                            {info.value}
                          </p>
                        </div>
                      </motion.a>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold mb-4 text-white">
                      Suivez-moi
                    </h4>
                    <div className="flex space-x-4">
                      {socialLinks.map((social, index) => (
                        <motion.a
                          key={social.name}
                          href={social.href}
                          className="p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                          whileHover={{ scale: 1.1, y: -5 }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: index * 0.1,
                            type: 'spring',
                            stiffness: 200,
                          }}
                          viewport={{ once: true }}
                        >
                          <social.icon className="w-6 h-6 text-white" />
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-white/20 rounded-lg">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-white">Disponibilité</h4>
                        <p className="text-white/80 text-sm leading-relaxed">
                          Je suis actuellement ouvert aux nouvelles opportunités et projets freelance. 
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Side - Contact Form */}
              <div className="p-8 lg:p-12">
                <motion.h3
                  className="text-2xl font-bold mb-8 text-gray-900 dark:text-white"
                  variants={itemVariants}
                >
                  Envoyez-moi un message
                </motion.h3>

                <motion.form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  variants={itemVariants}
                >
                  {/* Email */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Email *
                    </label>
                    <motion.input
                      type="email"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 text-gray-900 dark:text-white"
                      placeholder="votre@email.com"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Téléphone *
                    </label>
                    <motion.input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 text-gray-900 dark:text-white"
                      placeholder="06 XX XX XX XX"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Objet *
                    </label>
                    <motion.input
                      type="text"
                      id="title"
                      name="title"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 text-gray-900 dark:text-white"
                      placeholder="Objet de votre message"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Message *
                    </label>
                    <motion.textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none text-gray-900 dark:text-white"
                      placeholder="Décrivez votre projet ou votre question en détail..."
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>

                  {/* Time - Hidden field */}
                  <input type="hidden" name="time" />

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full relative overflow-hidden rounded-xl py-4 px-8 font-semibold text-lg transition-all duration-300 ${
                      submitStatus === 'success'
                        ? 'bg-green-500 text-white'
                        : submitStatus === 'error'
                        ? 'bg-red-500 text-white'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
                    } ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-xl shadow-lg'}`}
                    whileHover={!isSubmitting ? { scale: 1.02, y: -2 } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  >
                    {/* Button Background Animation */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0"
                      whileHover={{ opacity: 1, x: ['0%', '100%'] }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Button Content */}
                    <div className="relative flex items-center justify-center space-x-3">
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Envoi en cours...</span>
                        </>
                      ) : submitStatus === 'success' ? (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          <span>Message envoyé !</span>
                        </>
                      ) : submitStatus === 'error' ? (
                        <>
                          <AlertCircle className="w-5 h-5" />
                          <span>Erreur, réessayez</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Envoyer le message</span>
                          <motion.div
                            className="absolute right-4"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            →
                          </motion.div>
                        </>
                      )}
                    </div>
                  </motion.button>
                </motion.form>

                {/* Success Message */}
                {submitStatus === 'success' && (
                  <motion.div
                    className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-green-600 dark:text-green-400 flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Votre message a été envoyé avec succès ! Je vous répondrai bientôt.</span>
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
