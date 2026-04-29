export const features = [
  {
    id: 1,
    icon: "🎨",
    title: "Création de Contenu",
    description: "Générez du contenu visuel et textuel de haute qualité grâce à l'IA avancée."
  },
  {
    id: 2,
    icon: "⚡",
    title: "Automatisation",
    description: "Automatisez vos processus créatifs et gagnez un temps précieux."
  },
  {
    id: 3,
    icon: "🔒",
    title: "Sécurité",
    description: "Vos données sont protégées avec les meilleurs standards de sécurité."
  },
  {
    id: 4,
    icon: "📊",
    title: "Analytics",
    description: "Suivez vos performances et optimisez votre stratégie de contenu."
  }
];

export const useCases = [
  {
    id: 1,
    title: "Marketing Digital",
    description: "Créez des campagnes marketing percutantes avec du contenu généré par IA.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "E-commerce",
    description: "Générez automatiquement des descriptions produits et visuels attractifs.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "Réseaux Sociaux",
    description: "Produisez du contenu engageant pour toutes vos plateformes sociales.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    title: "Blog & SEO",
    description: "Rédigez des articles optimisés SEO en quelques minutes.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop"
  }
];

export const pricingPlans = [
  {
    id: 1,
    name: "Starter",
    price: "0",
    period: "mois",
    description: "Parfait pour découvrir Alexya",
    features: [
      "5 générations/mois",
      "Accès aux modèles de base",
      "Support communautaire",
      "Export standard"
    ],
    cta: "Commencer gratuitement",
    popular: false
  },
  {
    id: 2,
    name: "Pro",
    price: "29",
    period: "mois",
    description: "Pour les professionnels",
    features: [
      "100 générations/mois",
      "Modèles avancés",
      "Support prioritaire",
      "Export HD",
      "API access"
    ],
    cta: "Essayer Pro",
    popular: true
  },
  {
    id: 3,
    name: "Business",
    price: "99",
    period: "mois",
    description: "Pour les équipes",
    features: [
      "Générations illimitées",
      "Tous les modèles",
      "Support dédié 24/7",
      "Export 4K",
      "API complète",
      "Collaboration équipe"
    ],
    cta: "Contacter l'équipe",
    popular: false
  },
  {
    id: 4,
    name: "Enterprise",
    price: "Sur mesure",
    period: "",
    description: "Solutions personnalisées",
    features: [
      "Infrastructure dédiée",
      "Modèles sur mesure",
      "Account manager",
      "SLA garanti",
      "Intégration personnalisée",
      "Formation équipe"
    ],
    cta: "Nous contacter",
    popular: false
  }
];

export const faqs = [
  {
    id: 1,
    question: "Comment fonctionne Alexya ?",
    answer: "Alexya utilise des modèles d'IA de dernière génération pour créer du contenu de haute qualité. Il suffit de décrire ce que vous souhaitez obtenir, et notre IA s'occupe du reste."
  },
  {
    id: 2,
    question: "Puis-je utiliser le contenu généré commercialement ?",
    answer: "Oui, tous les contenus générés avec Alexya peuvent être utilisés à des fins commerciales, selon votre plan d'abonnement."
  },
  {
    id: 3,
    question: "Y a-t-il une période d'essai gratuite ?",
    answer: "Nous offrons un plan gratuit avec 5 générations par mois pour vous permettre de tester notre plateforme."
  },
  {
    id: 4,
    question: "Puis-je annuler mon abonnement à tout moment ?",
    answer: "Oui, vous pouvez annuler votre abonnement à tout moment depuis votre espace client. Aucun engagement requis."
  },
  {
    id: 5,
    question: "Quels formats de fichiers sont supportés ?",
    answer: "Nous supportons de nombreux formats : PNG, JPG, SVG pour les images, et TXT, PDF, DOCX pour les textes."
  }
];

export const stats = [
  { value: "+2M", label: "Contenus générés" },
  { value: "+10K", label: "Créateurs actifs" },
  { value: "+30K", label: "Clients satisfaits" },
  { value: "99.9%", label: "Uptime garanti" }
];

export const workflowSteps = [
  {
    step: "01",
    title: "Décrivez votre besoin",
    description: "Expliquez clairement ce que vous souhaitez créer en quelques mots."
  },
  {
    step: "02",
    title: "L'IA génère le contenu",
    description: "Notre intelligence artificielle traite votre demande et crée le contenu."
  },
  {
    step: "03",
    title: "Personnalisez si nécessaire",
    description: "Ajustez les paramètres ou demandez des modifications pour un résultat parfait."
  },
  {
    step: "04",
    title: "Exportez et utilisez",
    description: "Téléchargez votre contenu dans le format de votre choix et utilisez-le immédiatement."
  }
];
