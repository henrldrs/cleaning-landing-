export type SupportedLanguage = "fr" | "nl" | "es";

export const languageOptions: Array<{ code: SupportedLanguage; label: string }> = [
  { code: "fr", label: "Français" },
  { code: "nl", label: "Nederlands" },
  { code: "es", label: "Español" },
];

export const defaultLanguage: SupportedLanguage = "fr";

type Dictionary = {
  topBar: {
    title: string;
    currentLanguage: string;
    selectLabel: string;
  };
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    cta: string;
    secondaryCta: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      details: string[];
    }>;
  };
  about: {
    title: string;
    subtitle: string;
    story: string;
    method: string;
  };
  beforeAfter: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; result: string }>;
  };
  whyUs: {
    eco: { title: string; description: string };
    vetted: { title: string; description: string };
    guarantee: { title: string; description: string };
  };
  contact: {
    title: string;
    subtitle: string;
    fields: {
      name: string;
      email: string;
      serviceType: string;
      date: string;
      surface: string;
    };
    placeholders: {
      name: string;
      email: string;
      serviceType: string;
      surface: string;
    };
    options: {
      routine: string;
      specialized: string;
      periodic: string;
    };
    submit: string;
    estimateLabel: string;
    estimateHint: string;
    estimateEmpty: string;
  };
  process: {
    title: string;
    subtitle: string;
    steps: Array<{ title: string; description: string }>;
  };
  certifications: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  commitments: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  values: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; body: string }>;
  };
  footer: {
    legalTitle: string;
    contactTitle: string;
    independentLabel: string;
    statusLabel: string;
    statusValue: string;
    businessNumberLabel: string;
    addressLabel: string;
    emailLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    zoneLabel: string;
    zoneValue: string;
    links: {
      legal: string;
      privacy: string;
      terms: string;
      cgv: string;
      contact: string;
    };
    copyright: string;
    credits: string;
  };
  quickContact: {
    whatsappLabel: string;
    whatsappMessage: string;
  };
  login: {
    title: string;
    subtitle: string;
  };
};

export const dictionaries: Record<SupportedLanguage, Dictionary> = {
  fr: {
    topBar: {
      title: "Choix de langue",
      currentLanguage: "Langue actuelle",
      selectLabel: "Sélectionner la langue",
    },
    hero: {
      badge: "Professionnel indépendant du nettoyage",
      heading: "Un nettoyage professionnel en toute confiance",
      subheading:
        "Récupérez votre temps libre pendant que je garde votre maison impeccable, fraîche et accueillante.",
      cta: "Obtenir un devis gratuit",
      secondaryCta: "Réserver une intervention",
    },
    services: {
      badge: "Premium Cleaning Services",
      title: "Services",
      subtitle: "Des prestations adaptées aux particuliers et aux professionnels.",
      items: [
        {
          title: "Nettoyage courant",
          details: [
            "Nettoyage de bureaux, commerces, cabinets médicaux.",
            "Entretien de communs d’immeubles (escaliers, halls, ascenseurs).",
            "Nettoyage de maisons et appartements (ménage, dépoussiérage, sols).",
            "Nettoyage après déménagement ou avant état des lieux.",
          ],
        },
        {
          title: "Nettoyage spécialisé",
          details: [
            "Lavage de vitres (intérieur / extérieur).",
            "Nettoyage de moquettes, tapis, tissus d’ameublement.",
            "Nettoyage de cuisines professionnelles ou sanitaires.",
            "Nettoyage après travaux ou rénovation (poussières fines, résidus).",
          ],
        },
        {
          title: "Entretien périodique",
          details: [
            "Entretien hebdomadaire ou mensuel de locaux professionnels.",
            "Gestion de consommables (savon, papier, sacs poubelles).",
          ],
        },
      ],
    },
    about: {
      title: "À propos",
      subtitle: "Une approche indépendante, rigoureuse et humaine.",
      story:
        "Mary Cleaning Services est née d’une volonté simple : offrir un nettoyage premium, fiable et personnalisé, avec une relation directe et transparente.",
      method:
        "Chaque intervention suit une méthode claire, du diagnostic au contrôle qualité, pour garantir un résultat constant et une expérience client sereine.",
    },
    beforeAfter: {
      title: "Avant / Après",
      subtitle: "Des résultats visibles qui traduisent la qualité du service.",
      items: [
        {
          title: "Bureau professionnel",
          result: "Poste de travail assaini, surfaces nettes et ambiance plus professionnelle.",
        },
        {
          title: "Cuisine & surfaces",
          result: "Dégraissage ciblé et finition soignée sur les zones sensibles.",
        },
      ],
    },
    whyUs: {
      eco: {
        title: "Produits écoresponsables",
        description:
          "Des produits sûrs et efficaces pour votre famille, vos animaux et vos surfaces.",
      },
      vetted: {
        title: "Professionnel vérifié",
        description:
          "Un professionnel formé et contrôlé pour une prestation fiable.",
      },
      guarantee: {
        title: "Satisfaction garantie",
        description:
          "Si un détail est oublié, je le corrige rapidement sans frais supplémentaires.",
      },
    },
    contact: {
      title: "Réservez votre nettoyage",
      subtitle:
        "Dites-moi ce dont vous avez besoin et je vous envoie votre devis gratuit sous 24h.",
      fields: {
        name: "Nom",
        email: "E-mail",
        serviceType: "Type de service",
        date: "Date souhaitée",
        surface: "Surface (m²)",
      },
      placeholders: {
        name: "Votre nom complet",
        email: "vous@exemple.com",
        serviceType: "Choisissez un service",
        surface: "Ex: 120",
      },
      options: {
        routine: "Nettoyage courant",
        specialized: "Nettoyage spécialisé",
        periodic: "Entretien périodique",
      },
      submit: "Demander mon devis gratuit",
      estimateLabel: "Estimation automatique",
      estimateHint: "Basée sur le type de service et la surface indiquée.",
      estimateEmpty: "Sélectionnez un service et ajoutez une surface pour afficher une estimation.",
    },
    process: {
      title: "Processus de nettoyage",
      subtitle: "Une méthode claire pour garantir un résultat constant et premium.",
      steps: [
        {
          title: "Diagnostic",
          description: "Analyse des besoins, des surfaces et des priorités avant intervention.",
        },
        {
          title: "Intervention",
          description: "Exécution rigoureuse avec matériel adapté et produits écoresponsables.",
        },
        {
          title: "Contrôle qualité",
          description: "Vérification finale point par point pour assurer un niveau irréprochable.",
        },
      ],
    },
    certifications: {
      title: "Certifications et assurances",
      items: [
        {
          title: "Standards qualité inspirés ISO",
          description: "Processus structurés et contrôles réguliers sur chaque prestation.",
        },
        {
          title: "Produits écologiques sélectionnés",
          description: "Produits responsables, efficaces et adaptés aux environnements sensibles.",
        },
        {
          title: "Assurance RC Professionnelle",
          description: "Couverture professionnelle active pour une collaboration en toute confiance.",
        },
      ],
    },
    commitments: {
      title: "Engagements",
      items: [
        {
          title: "Ponctualité",
          description: "Interventions à l’heure, planning respecté.",
        },
        {
          title: "Discrétion",
          description: "Présence professionnelle, respect de vos espaces.",
        },
        {
          title: "Satisfaction garantie",
          description: "Ajustement rapide si un point doit être revu.",
        },
      ],
    },
    values: {
      title: "MES VALEURS",
      subtitle:
        "Une approche humaine, professionnelle et alignée sur des principes clairs.",
      items: [
        {
          title: "Sécurité et discrétion",
          body:
            "Il est essentiel que les intervenants s’intègrent à la culture de l’entreprise. J’accorde donc une attention particulière à l’adéquation entre la bonne personne et le bon travail. Besoin d’une intervention discrète ou d’un profil formé à la sécurité ? C’est intégré dans ma manière de travailler.",
        },
        {
          title: "Hospitalité",
          body:
            "Le professionnalisme passe aussi par l’accueil et le relationnel. J’assure un service précis, respectueux et proactif, en gardant à l’esprit que la personne en charge du nettoyage représente aussi l’image de votre organisation auprès de vos équipes et de vos clients.",
        },
        {
          title: "FOI",
          body:
            "La foi est un pilier dans ma manière d’entreprendre : elle me guide vers l’excellence, l’honnêteté et la constance dans le service. Elle nourrit ma volonté d’améliorer la qualité de vie de mes clients, tout en bâtissant une activité saine qui me permet de consacrer davantage de temps à ma famille.",
        },
      ],
    },
    footer: {
      legalTitle: "🧾 Informations légales",
      contactTitle: "📞 Contact info",
      independentLabel: "Technicienne de surface indépendante",
      statusLabel: "Statut",
      statusValue: "Indépendante personne physique / Entreprise individuelle",
      businessNumberLabel: "Numéro d’entreprise (BCE / TVA)",
      addressLabel: "Adresse professionnelle",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      hoursLabel: "Disponibilité",
      hoursValue: "Lundi au vendredi, 8h–18h",
      zoneLabel: "Zone d’intervention",
      zoneValue: "Brabant wallon, Brabant flamand, Bruxelles",
      links: {
        legal: "Mentions légales",
        privacy: "Politique de confidentialité",
        terms: "Conditions générales",
        cgv: "Conditions générales (CGV)",
        contact: "Contact",
      },
      copyright: "© 2026 – Mary Cleaning Services. Tous droits réservés.",
      credits: "Crédits : Site réalisé à titre d’exemple, photos : Unsplash.",
    },
    quickContact: {
      whatsappLabel: "Contacter sur WhatsApp",
      whatsappMessage: "Bonjour, je souhaite un devis pour une intervention de nettoyage.",
    },
    login: {
      title: "Espace client",
      subtitle:
        "Cette fonctionnalité sera bientôt disponible pour vous offrir une expérience plus fluide et plus pratique.",
    },
  },
  nl: {
    topBar: {
      title: "Taalkeuze",
      currentLanguage: "Huidige taal",
      selectLabel: "Selecteer taal",
    },
    hero: {
      badge: "Betrouwbare zelfstandige schoonmaakprofessional",
      heading: "Professionele schoonmaak waarop u kunt vertrouwen",
      subheading:
        "Win uw vrije tijd terug terwijl ik uw woning elke week fris en stralend schoon houd.",
      cta: "Vraag een gratis offerte aan",
      secondaryCta: "Plan een interventie",
    },
    services: {
      badge: "Premium Cleaning Services",
      title: "Diensten",
      subtitle: "Aangepaste diensten voor particulieren en professionele locaties.",
      items: [
        {
          title: "Reguliere schoonmaak",
          details: [
            "Schoonmaak van kantoren, winkels en medische praktijken.",
            "Onderhoud van gemeenschappelijke delen van gebouwen (trappen, hallen, liften).",
            "Schoonmaak van huizen en appartementen (huishoudelijk werk, afstoffen, vloeren).",
            "Schoonmaak na verhuis of vóór plaatsbeschrijving.",
          ],
        },
        {
          title: "Gespecialiseerde schoonmaak",
          details: [
            "Ramen wassen (binnen / buiten).",
            "Reiniging van tapijten, vloerkleden en meubelstoffen.",
            "Schoonmaak van professionele keukens of sanitair.",
            "Schoonmaak na werken of renovatie (fijn stof, resten).",
          ],
        },
        {
          title: "Periodiek onderhoud",
          details: [
            "Wekelijks of maandelijks onderhoud van professionele ruimtes.",
            "Beheer van verbruiksartikelen (zeep, papier, vuilniszakken).",
          ],
        },
      ],
    },
    about: {
      title: "Over mij",
      subtitle: "Een zelfstandige aanpak: precies, betrouwbaar en menselijk.",
      story:
        "Mary Cleaning Services is ontstaan met één doel: premium en persoonlijke schoonmaak leveren, met direct contact en heldere communicatie.",
      method:
        "Elke interventie volgt een vaste methode, van diagnose tot kwaliteitscontrole, voor consistente resultaten.",
    },
    beforeAfter: {
      title: "Voor / Na",
      subtitle: "Zichtbare resultaten die kwaliteit tastbaar maken.",
      items: [
        {
          title: "Professioneel kantoor",
          result: "Schonere werkposten, nette oppervlakken en een professionelere uitstraling.",
        },
        {
          title: "Keuken & oppervlakken",
          result: "Gerichte ontvetting en nauwkeurige afwerking op gevoelige zones.",
        },
      ],
    },
    whyUs: {
      eco: {
        title: "Milieuvriendelijke producten",
        description:
          "Veilige en doeltreffende producten voor gezin, huisdieren en oppervlakken.",
      },
      vetted: {
        title: "Gescreende professional",
        description:
          "Professioneel opgeleid en gecontroleerd, zodat u met vertrouwen kunt boeken.",
      },
      guarantee: {
        title: "Tevredenheidsgarantie",
        description:
          "Is er iets gemist, dan los ik het snel op zonder extra kost.",
      },
    },
    contact: {
      title: "Plan uw schoonmaak",
      subtitle:
        "Vertel me wat u nodig heeft en ik stuur binnen 24 uur een gratis offerte.",
      fields: {
        name: "Naam",
        email: "E-mail",
        serviceType: "Type dienst",
        date: "Gewenste datum",
        surface: "Oppervlakte (m²)",
      },
      placeholders: {
        name: "Uw volledige naam",
        email: "u@voorbeeld.com",
        serviceType: "Kies een dienst",
        surface: "Bijv.: 120",
      },
      options: {
        routine: "Reguliere schoonmaak",
        specialized: "Gespecialiseerde schoonmaak",
        periodic: "Periodiek onderhoud",
      },
      submit: "Vraag mijn gratis offerte aan",
      estimateLabel: "Automatische schatting",
      estimateHint: "Gebaseerd op diensttype en opgegeven oppervlakte.",
      estimateEmpty: "Kies een dienst en voeg een oppervlakte toe voor een schatting.",
    },
    process: {
      title: "Schoonmaakproces",
      subtitle: "Een duidelijke aanpak voor consistente premium kwaliteit.",
      steps: [
        {
          title: "Diagnose",
          description: "Analyse van behoeften, zones en prioriteiten vóór de interventie.",
        },
        {
          title: "Interventie",
          description: "Nauwkeurige uitvoering met aangepast materiaal en ecologische producten.",
        },
        {
          title: "Kwaliteitscontrole",
          description: "Eindcontrole per punt om een hoog afwerkingsniveau te garanderen.",
        },
      ],
    },
    certifications: {
      title: "Certificeringen en verzekeringen",
      items: [
        {
          title: "Kwaliteitsstandaarden geïnspireerd op ISO",
          description: "Gestructureerde processen en regelmatige kwaliteitscontroles.",
        },
        {
          title: "Geselecteerde ecologische producten",
          description: "Verantwoorde en doeltreffende producten voor gevoelige omgevingen.",
        },
        {
          title: "Professionele BA-verzekering",
          description: "Actieve professionele dekking voor volledige gemoedsrust.",
        },
      ],
    },
    commitments: {
      title: "Engagementen",
      items: [
        {
          title: "Stiptheid",
          description: "Op tijd op locatie, planning strikt gerespecteerd.",
        },
        {
          title: "Discretie",
          description: "Professionele aanwezigheid met respect voor uw omgeving.",
        },
        {
          title: "Tevredenheidsgarantie",
          description: "Snelle bijsturing wanneer een punt opnieuw bekeken moet worden.",
        },
      ],
    },
    values: {
      title: "MIJN WAARDEN",
      subtitle: "Een menselijke en professionele aanpak, gedragen door duidelijke principes.",
      items: [
        {
          title: "Veiligheid en discretie",
          body:
            "Discreet en veilig werken staat centraal. Ik zorg voor een aanpak die past bij de bedrijfscultuur en de noden van elke klant, inclusief omgevingen waar vertrouwelijkheid of veiligheidstraining belangrijk is.",
        },
        {
          title: "Hospitality",
          body:
            "Naast kwaliteit in schoonmaak hecht ik veel belang aan gastvrijheid. Een nette, professionele en proactieve houding maakt mee het verschil voor uw medewerkers en bezoekers.",
        },
        {
          title: "GELOOF",
          body:
            "Geloof is een fundament in mijn ondernemerschap. Het helpt mij om integer te werken, duurzame kwaliteit te leveren en een gezond evenwicht op te bouwen dat meer tijd met mijn familie mogelijk maakt.",
        },
      ],
    },
    footer: {
      legalTitle: "🧾 Wettelijke informatie",
      contactTitle: "📞 Contact info",
      independentLabel: "Zelfstandige schoonmaakprofessional",
      statusLabel: "Statuut",
      statusValue: "Zelfstandige natuurlijke persoon / Eenmanszaak",
      businessNumberLabel: "Ondernemingsnummer (KBO / BTW)",
      addressLabel: "Zakelijk adres",
      emailLabel: "E-mail",
      phoneLabel: "Telefoon",
      hoursLabel: "Beschikbaar",
      hoursValue: "Maandag tot vrijdag, 8u–18u",
      zoneLabel: "Werkgebied",
      zoneValue: "Waals-Brabant, Vlaams-Brabant, Brussel",
      links: {
        legal: "Juridische vermeldingen",
        privacy: "Privacybeleid",
        terms: "Algemene voorwaarden",
        cgv: "Algemene voorwaarden",
        contact: "Contact",
      },
      copyright: "© 2026 – Mary Cleaning Services. Alle rechten voorbehouden.",
      credits: "Credits: Voorbeeldwebsite, foto’s: Unsplash.",
    },
    quickContact: {
      whatsappLabel: "Contact via WhatsApp",
      whatsappMessage: "Hallo, ik wil graag een offerte voor een schoonmaakinterventie.",
    },
    login: {
      title: "Klantenzone",
      subtitle:
        "Deze functie is binnenkort beschikbaar om u een vlottere en praktischer ervaring te bieden.",
    },
  },
  es: {
    topBar: {
      title: "Selector de idioma",
      currentLanguage: "Idioma actual",
      selectLabel: "Seleccionar idioma",
    },
    hero: {
      badge: "Profesional independiente de limpieza",
      heading: "Limpieza profesional en la que puedes confiar",
      subheading:
        "Recupera tu tiempo libre mientras mantengo tu hogar impecable, fresco y acogedor.",
      cta: "Solicitar presupuesto gratis",
      secondaryCta: "Reservar una intervención",
    },
    services: {
      badge: "Premium Cleaning Services",
      title: "Servicios",
      subtitle: "Servicios adaptados para hogares y espacios profesionales.",
      items: [
        {
          title: "Limpieza habitual",
          details: [
            "Limpieza de oficinas, comercios y consultorios médicos.",
            "Mantenimiento de zonas comunes de edificios (escaleras, vestíbulos, ascensores).",
            "Limpieza de casas y apartamentos (mantenimiento, polvo, suelos).",
            "Limpieza después de mudanza o antes de inspección de salida.",
          ],
        },
        {
          title: "Limpieza especializada",
          details: [
            "Limpieza de cristales (interior / exterior).",
            "Limpieza de moquetas, alfombras y tapicerías.",
            "Limpieza de cocinas profesionales o sanitarios.",
            "Limpieza tras obras o renovación (polvo fino, residuos).",
          ],
        },
        {
          title: "Mantenimiento periódico",
          details: [
            "Mantenimiento semanal o mensual de locales profesionales.",
            "Gestión de consumibles (jabón, papel, bolsas de basura).",
          ],
        },
      ],
    },
    about: {
      title: "Sobre mí",
      subtitle: "Un enfoque independiente, preciso y humano.",
      story:
        "Mary Cleaning Services nace con una misión clara: ofrecer limpieza premium y personalizada con contacto directo y transparente.",
      method:
        "Cada intervención sigue un método definido, desde el diagnóstico hasta el control de calidad, para resultados constantes.",
    },
    beforeAfter: {
      title: "Antes / Después",
      subtitle: "Resultados visibles que reflejan la calidad del servicio.",
      items: [
        {
          title: "Oficina profesional",
          result: "Puestos limpios, superficies cuidadas y una imagen más profesional.",
        },
        {
          title: "Cocina y superficies",
          result: "Desengrase específico y acabado preciso en zonas sensibles.",
        },
      ],
    },
    whyUs: {
      eco: {
        title: "Productos ecológicos",
        description:
          "Productos seguros y eficaces para tu familia, mascotas y superficies.",
      },
      vetted: {
        title: "Profesional verificado",
        description:
          "Profesional capacitado y verificado para darte total confianza.",
      },
      guarantee: {
        title: "Satisfacción garantizada",
        description:
          "Si algo se pasa por alto, lo corrijo rápidamente sin costo adicional.",
      },
    },
    contact: {
      title: "Reserva tu limpieza",
      subtitle:
        "Cuéntame lo que necesitas y te enviaré un presupuesto gratuito en 24 horas.",
      fields: {
        name: "Nombre",
        email: "Correo electrónico",
        serviceType: "Tipo de servicio",
        date: "Fecha preferida",
        surface: "Superficie (m²)",
      },
      placeholders: {
        name: "Tu nombre completo",
        email: "tu@ejemplo.com",
        serviceType: "Elige un servicio",
        surface: "Ej.: 120",
      },
      options: {
        routine: "Limpieza habitual",
        specialized: "Limpieza especializada",
        periodic: "Mantenimiento periódico",
      },
      submit: "Solicitar mi presupuesto gratis",
      estimateLabel: "Estimación automática",
      estimateHint: "Basada en el tipo de servicio y la superficie indicada.",
      estimateEmpty: "Selecciona un servicio y añade una superficie para ver una estimación.",
    },
    process: {
      title: "Proceso de limpieza",
      subtitle: "Un método claro para garantizar resultados premium y consistentes.",
      steps: [
        {
          title: "Diagnóstico",
          description: "Análisis de necesidades, superficies y prioridades antes de actuar.",
        },
        {
          title: "Intervención",
          description: "Ejecución precisa con material adecuado y productos ecológicos.",
        },
        {
          title: "Control de calidad",
          description: "Verificación final punto por punto para asegurar excelencia.",
        },
      ],
    },
    certifications: {
      title: "Certificaciones y seguros",
      items: [
        {
          title: "Estándares de calidad inspirados en ISO",
          description: "Procesos estructurados y controles regulares en cada servicio.",
        },
        {
          title: "Productos ecológicos seleccionados",
          description: "Productos responsables y eficaces para entornos sensibles.",
        },
        {
          title: "Seguro de responsabilidad civil profesional",
          description: "Cobertura profesional activa para trabajar con total confianza.",
        },
      ],
    },
    commitments: {
      title: "Compromisos",
      items: [
        {
          title: "Puntualidad",
          description: "Intervenciones a tiempo y planificación respetada.",
        },
        {
          title: "Discreción",
          description: "Presencia profesional y respeto total de tus espacios.",
        },
        {
          title: "Satisfacción garantizada",
          description: "Ajustes rápidos si algún punto requiere revisión.",
        },
      ],
    },
    values: {
      title: "MIS VALORES",
      subtitle: "Un enfoque humano y profesional guiado por principios claros.",
      items: [
        {
          title: "Seguridad y discreción",
          body:
            "La discreción y la seguridad forman parte de cada intervención. Adapto mi servicio a la cultura de cada empresa y a contextos donde se requiere máxima confianza.",
        },
        {
          title: "Hospitalidad",
          body:
            "La limpieza también es imagen y trato. Trabajo con precisión, profesionalidad y actitud proactiva para aportar valor a tus equipos y clientes.",
        },
        {
          title: "FE",
          body:
            "La fe es un pilar en mi forma de emprender: me impulsa a trabajar con excelencia, honestidad y constancia, buscando mejorar la calidad de vida de mis clientes y dedicar más tiempo a mi familia.",
        },
      ],
    },
    footer: {
      legalTitle: "🧾 Información legal",
      contactTitle: "📞 Información de contacto",
      independentLabel: "Profesional independiente de limpieza",
      statusLabel: "Estatus",
      statusValue: "Autónoma persona física / Empresa individual",
      businessNumberLabel: "Número de empresa (BCE / IVA)",
      addressLabel: "Dirección profesional",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono",
      hoursLabel: "Disponibilidad",
      hoursValue: "De lunes a viernes, 8h–18h",
      zoneLabel: "Zona de intervención",
      zoneValue: "Brabante Valón, Brabante Flamenco, Bruselas",
      links: {
        legal: "Aviso legal",
        privacy: "Política de privacidad",
        terms: "Condiciones generales",
        cgv: "Condiciones generales",
        contact: "Contacto",
      },
      copyright: "© 2026 – Mary Cleaning Services. Todos los derechos reservados.",
      credits: "Créditos: Sitio de ejemplo, fotos: Unsplash.",
    },
    quickContact: {
      whatsappLabel: "Contactar por WhatsApp",
      whatsappMessage: "Hola, me gustaría solicitar un presupuesto para una intervención de limpieza.",
    },
    login: {
      title: "Espacio cliente",
      subtitle:
        "Esta funcionalidad estará disponible muy pronto para ofrecerte una experiencia más fluida y práctica.",
    },
  },
};
