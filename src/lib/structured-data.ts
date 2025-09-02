// Données structurées FAQ pour améliorer le SEO
export const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Quelles technologies maîtrise Abdallah Karim ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Abdallah Karim maîtrise la cybersécurité et le cloud computing avec un large éventail de technologies : AWS, Microsoft Azure, Google Cloud Platform, Docker, Kubernetes, Terraform, Ansible, Linux, réseaux, ainsi que les outils de sécurité avancée (ISO 27001, firewalls, SIEM, pentesting)."
      }
    },
    {
      "@type": "Question", 
      "name": "Combien d'années d'expérience a Abdallah Karim ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Abdallah Karim possède plusieurs années d'expérience en ingénierie informatique, cybersécurité et cloud, avec des stages et alternances réalisés dans des environnements techniques exigeants tels que Thales."
      }
    },
    {
      "@type": "Question",
      "name": "Où travaille actuellement Abdallah Karim ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Abdallah Karim est alternant chez Thales en tant que Cloud Automation Engineer, où il contribue à l’automatisation et à la sécurisation des infrastructures cloud."
      }
    },
    {
      "@type": "Question",
      "name": "Quels types de projets réalise Abdallah Karim ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Abdallah Karim réalise des projets en cybersécurité (audit, pentesting, conformité ISO 27001, gestion des risques) et en cloud (déploiement d’infrastructures AWS, CI/CD, automatisation avec Terraform et Ansible, sécurisation d’architectures cloud)."
      }
    },
    {
      "@type": "Question",
      "name": "Comment contacter Abdallah Karim pour un projet ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Vous pouvez contacter Abdallah Karim via son email professionnel ou via ses profils LinkedIn et GitHub."
      }
    },
    {
      "@type": "Question",
      "name": "Abdallah Karim est-il disponible pour des missions freelance ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Abdallah Karim est ouvert aux opportunités et collaborations dans le domaine de la cybersécurité et du cloud. N'hésitez pas à le contacter pour discuter de vos besoins."
      }
    }
  ]
};

// Données structurées pour les compétences
export const skillsStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Abdallah Karim",
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Cybersécurité",
      "credentialCategory": "Compétence technique",
      "competencyRequired": "Audit, pentesting, conformité ISO 27001, sécurité réseau"
    },
    {
      "@type": "EducationalOccupationalCredential", 
      "name": "Cloud Computing (AWS, Azure, GCP)",
      "credentialCategory": "Compétence technique",
      "competencyRequired": "Conception et sécurisation d’architectures cloud"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Infrastructure as Code (Terraform, Ansible)",
      "credentialCategory": "Compétence technique", 
      "competencyRequired": "Automatisation et déploiement d’infrastructures cloud"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "DevSecOps",
      "credentialCategory": "Compétence technique",
      "competencyRequired": "CI/CD sécurisé, intégration d’outils de sécurité dans les pipelines"
    }
  ]
};