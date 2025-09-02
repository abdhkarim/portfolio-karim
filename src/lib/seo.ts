// Fonction utilitaire pour générer les mots-clés SEO optimisés pour Marseille
export const generateSEOKeywords = () => {
  const baseKeywords = [
    // Identité
    'Abdallah Karim',
    
    // Métier + Localisation
    'ingénieur cybersécurité marseille',
    'expert cloud marseille',
    'consultant cloud security marseille',
    'cybersecurity engineer marseille',
    'cloud engineer marseille',
    'devsecops marseille',
    'architecte cloud marseille',
    'consultant cybersécurité marseille',
    
    // Localisation étendue
    'cybersécurité marseille 13000',
    'expert cloud aix-en-provence',
    'ingénieur sécurité bouches-du-rhône',
    'cybersécurité paca',
    'expert sécurité provence',
    'consultant cloud région sud',
    'freelance cybersécurité marseille',
    'prestataire cloud marseille',
    
    // Services + Localisation
    'audit cybersécurité marseille',
    'pentest marseille',
    'conformité iso 27001 marseille',
    'sécurisation infrastructures cloud marseille',
    'déploiement aws marseille',
    'sécurité réseau marseille',
    'devsecops marseille',
    'infrastructure as code marseille',
    'monitoring sécurité marseille',
    'cloud automation marseille',
    
    // Technologies
    'AWS',
    'Azure',
    'Google Cloud Platform',
    'Docker',
    'Kubernetes',
    'Terraform',
    'Ansible',
    'Linux',
    'SIEM',
    'ISO 27001',
    'Pentesting',
    'Cloud Security',
    'Zero Trust',
    'VPN',
    'IAM',
    
    // Secteurs
    'sécurité entreprise marseille',
    'cloud entreprise marseille',
    'sécurité startup marseille',
    'sécurité administration marseille',
    'thales',
    'polytech marseille',
    
    // Compétences
    'architecture sécurisée',
    'optimisation cloud',
    'gestion risques cyber',
    'audit de sécurité',
    'analyse de vulnérabilités',
    'sécurité applicative',
    'déploiement automatisé',
    
    // Quartiers Marseille
    'cybersécurité marseille centre',
    'cloud expert vieux port marseille',
    'sécurité la joliette marseille',
    'expert cloud castellane marseille',
    'ingénieur cybersécurité prado marseille',
    'consultant cloud saint-charles marseille',
    
    // Mots-clés longue traîne
    'ingénieur cybersécurité expérimenté marseille',
    'spécialiste cloud aws marseille',
    'expert sécurité cloud marseille',
    'consultant iso 27001 marseille',
    'architecte devsecops marseille',
    'solutions cloud sécurisées marseille',
    'cybersécurité et cloud professionnel marseille'
  ];
  
  return baseKeywords.join(', ');
};

// Données structurées pour le SEO
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://portfolio-abdallah-karim.vercel.app/#person",
      "name": "Abdallah Karim",
      "givenName": "Karim",
      "familyName": "Abdallah",
      "jobTitle": "Ingénieur Cybersécurité & Cloud",
      "description": "Ingénieur en cybersécurité et cloud computing, spécialisé en AWS, infrastructures sécurisées et automatisation DevSecOps.",
      "url": "https://portfolio-abdallah-karim.vercel.app/",
      "image": "https://portfolio-abdallah-karim.vercel.app/og-ak.png",
      "email": "abdallah.karim.pro@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Marseille",
        "addressRegion": "Provence-Alpes-Côte d'Azur",
        "addressCountry": "France"
      },
      "worksFor": {
        "@type": "Organization",
        "name": "Thales",
        "url": "https://www.thalesgroup.com/"
      },
      "alumniOf": [
        {
          "@type": "EducationalOrganization",
          "name": "Polytech Marseille",
          "url": "https://polytech.univ-amu.fr/"
        },
        {
          "@type": "EducationalOrganization",
          "name": "Master FSI (ANSSI)",
          "url": "https://formations.univ-amu.fr/fr/offre/fiabilite-securite-informatique.html"
        }
      ],
      "knowsAbout": [
        "Cybersécurité", "Cloud AWS", "Azure", "GCP", "Terraform", "Ansible",
        "Docker", "Kubernetes", "Linux", "SIEM", "Pentesting",
        "Audit ISO 27001", "IAM", "DevSecOps", "Zero Trust"
      ],
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Ingénieur Cybersécurité & Cloud",
        "occupationLocation": {
          "@type": "City",
          "name": "Marseille"
        },
        "skills": [
          "Sécurité Cloud",
          "Pentesting",
          "Architecture Sécurisée",
          "Infrastructure as Code",
          "DevSecOps"
        ]
      },
      "sameAs": [
        "https://linkedin.com/in/abdallah-karim",
        "https://github.com/abdallahkarim"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://portfolio-abdallah-karim.vercel.app/#website",
      "name": "Abdallah Karim - Portfolio Cybersécurité & Cloud",
      "description": "Portfolio professionnel d'Abdallah Karim, ingénieur en cybersécurité et cloud spécialisé en AWS, DevSecOps et infrastructures sécurisées.",
      "url": "https://portfolio-abdallah-karim.vercel.app/",
      "inLanguage": "fr-FR",
      "author": {
        "@id": "https://portfolio-abdallah-karim.vercel.app/#person"
      },
      "copyrightYear": "2025",
      "genre": "Portfolio professionnel",
      "keywords": generateSEOKeywords(),
      "mainEntity": {
        "@id": "https://portfolio-abdallah-karim.vercel.app/#person"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://portfolio-abdallah-karim.vercel.app/#webpage",
      "name": "Accueil - Abdallah Karim Portfolio",
      "description": "Découvrez le portfolio d'Abdallah Karim, ingénieur en cybersécurité et cloud spécialisé en infrastructures sécurisées et automatisées.",
      "url": "https://portfolio-abdallah-karim.vercel.app/",
      "inLanguage": "fr-FR",
      "isPartOf": {
        "@id": "https://portfolio-abdallah-karim.vercel.app/#website"
      },
      "about": {
        "@id": "https://portfolio-abdallah-karim.vercel.app/#person"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://portfolio-abdallah-karim.vercel.app/og-ak.png",
        "width": 1200,
        "height": 630
      }
    }
  ]
};

// Métadonnées optimisées pour le SEO local Marseille
export const seoMetadata = {
  title: "Abdallah Karim - Cybersécurité & Cloud Marseille | AWS DevSecOps",
  description: "🔐 Ingénieur cybersécurité & cloud à Marseille. Expert AWS, DevSecOps, Terraform, ISO 27001. Expérience chez Thales, Polytech Marseille et Master FSI ANSSI.",
  keywords: generateSEOKeywords(),
  ogImage: "https://portfolio-abdallah-karim.vercel.app/og-ak.png",
  url: "https://portfolio-abdallah-karim.vercel.app/",
  twitterHandle: "@abdallahkarim",
  location: "Marseille, Provence-Alpes-Côte d'Azur, France",
  geo: {
    latitude: "43.2965",
    longitude: "5.3698"
  },
  areaServed: [
    "Marseille",
    "Aix-en-Provence", 
    "Bouches-du-Rhône",
    "Provence-Alpes-Côte d'Azur",
    "Région Sud"
  ]
};