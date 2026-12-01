/**
 * Centralized portfolio dataset shared across both UI modes:
 * - "experience": interactive 3D scene (React Three Fiber / Three.js + drei + GSAP)
 * - "minimal": clean typographic layout
 */

export type PortfolioMode = 'experience' | 'minimal';

export interface NavigationItem {
  id: string;
  indexLabel: string;
  label: string;
  href: string;
  legacyHref: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  isCurrent: boolean;
}

export interface EducationItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  description: string;
  modules?: string[];
  note?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string | null;
  repoUrl: string | null;
  comingSoon: boolean;
  comingSoonLabel?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  backTitle: string;
  shortDescription: string;
  description: string;
  url: string;
  image: string | null;
}

export interface ContactFormField {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea';
  rows?: number;
  required: boolean;
}

export interface SocialLink {
  label: string;
  url: string | null;
  icon: string;
  available: boolean;
  unavailableMessage?: string;
}

export interface PortfolioData {
  meta: {
    siteTitle: string;
    brandHandle: string;
    personalBrand: string;
    language: string;
    copyrightYear: number;
    owner: string;
    favicon: string;
  };
  navigation: NavigationItem[];
  hero: {
    fullName: string;
    headline: string;
    rolePrefix: string;
    roleSuffix: string;
    tagline: string;
    avatar: string;
    avatarAlt: string;
    scrollCtaLabel: string;
  };
  about: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    legacyAbout: {
      sectionNumber: string;
      paragraphs: string[];
    };
  };
  skills: {
    sectionTitle: string;
    primary: string[];
    foundational: string[];
  };
  experience: {
    sectionTitle: string;
    items: ExperienceItem[];
  };
  education: {
    sectionTitle: string;
    items: EducationItem[];
    practiceArchivePath: string;
  };
  projects: {
    sectionNumber: string;
    title: string;
    ctaLabel: string;
    items: ProjectItem[];
  };
  resources: {
    title: string;
    subtitle: string;
    items: ResourceItem[];
  };
  contact: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    email: string;
    mailto: string;
    formFields: ContactFormField[];
    submitLabel: string;
    pendingSubmitMessage: string;
    socials: {
      github: SocialLink;
      linkedin: SocialLink;
    };
    cv: {
      label: string;
      url: string | null;
      available: boolean;
      unavailableMessage: string;
    };
  };
}

export const portfolioData: PortfolioData = {
  meta: {
    siteTitle: 'Portafoli - Marcel Cayuela Dolcet',
    brandHandle: './MCD.sh',
    personalBrand: 'NodeBridge',
    language: 'ca',
    copyrightYear: 2025,
    owner: 'Marcel Cayuela Dolcet',
    favicon: 'fotos-portafoli/favicon-32.png'
  },

  navigation: [
    { id: 'home', indexLabel: '01.', label: 'Inici', href: '#inici', legacyHref: 'index.html' },
    { id: 'resources', indexLabel: '03.', label: 'Recursos', href: '#recursos', legacyHref: 'recursos.html' },
    { id: 'about', indexLabel: '04.', label: 'Sobre mi', href: '#sobre-mi', legacyHref: 'index.html#sobre-mi' },
    { id: 'projects', indexLabel: '05.', label: 'Projectes', href: '#projectes', legacyHref: 'index.html#projectes' },
    { id: 'contact', indexLabel: '06.', label: 'Contacte', href: '#contacte', legacyHref: 'contacte.html' }
  ],

  hero: {
    fullName: 'Marcel Cayuela Dolcet',
    headline: 'Software Builder & Automation Specialist </>',
    rolePrefix: 'Software Builder',
    roleSuffix: 'Automation Specialist',
    tagline: 'Transformant idees en arquitectures eficients i processos optimitzats.',
    avatar: 'fotos-portafoli/avatar.png',
    avatarAlt: 'Avatar de Marcel Cayuela',
    scrollCtaLabel: 'Anar a la secció sobre mi'
  },

  about: {
    sectionNumber: '02.',
    title: 'Sobre mi',
    subtitle: 'Qui soc?',
    paragraphs: [
      "Soc el Marcel, un Creador de Solucions Digitals i la ment darrere de NodeBridge, la meva marca personal de freelancing. El meu enfocament es basa en l'autoexigència i l'eficiència operativa: no em conformo amb el mínim viable, aplico sempre un 101% per optimitzar cada procés i elevar la qualitat del producte final.",
      "Actualment, em centro en la construcció d'arquitectures robustes amb .NET, utilitzant Blazor i Razor per a interfícies dinàmiques. Domino la gestió de dades amb MongoDB i sistemes relacionals, adaptant-me a les necessitats de cada infraestructura.",
      "Sota el segell de NodeBridge, m'especialitzo en l'automatització de fluxos de treball amb n8n, connectant ecosistemes digitals per eliminar tasques repetitives i maximitzar la productivitat."
    ],
    // Preserved from sobre-mi.html during migration validation
    legacyAbout: {
      sectionNumber: '04.',
      paragraphs: [
        "Hola! Soc el Marcel, un noi molt exigent amb mi mateix. El meu objectiu mai serà ficar un 50% d'esforç per haver de treballar menys, sinó que sempre hi ficaré un 100% o inclús un 101% per a poder ser un 1% millor que la meva versió anterior.",
        "Actualment estic centrat en el desenvolupament front-end, però tinc moltes ganes d'endinsar-me en el món del back-end per convertir-me en un desenvolupador més complet."
      ]
    }
  },

  skills: {
    sectionTitle: 'Amb quines tecnologies treballo?',
    primary: [
      '.NET (Blazor / Razor)',
      'n8n (Workflow Automation)',
      'C# & JavaScript (ES6+)',
      'MongoDB & SQL',
      'HTML5 & CSS3 (Sass)',
      'Git & GitHub'
    ],
    // Preserved from sobre-mi.html
    foundational: ['HTML', 'CSS', 'JavaScript', 'PHP (nocions)', 'SQL (MySQL)']
  },

  experience: {
    sectionTitle: 'Quina és la meva experiència laboral?',
    items: [
      {
        id: 'nodebridge-founder',
        period: 'Actualitat',
        role: 'Founder & Lead Developer',
        company: 'NodeBridge (Freelance)',
        description:
          "Desenvolupament de solucions a mida i automatització de processos de negoci. Creació d'eines digitals escalables per a clients externs.",
        isCurrent: true
      },
      {
        id: 'simm-it-support',
        period: 'Juliol 2025 - Setembre 2025',
        role: 'IT Support',
        company: 'SIMM',
        description:
          'Manteniment i optimització de sistemes IT, assegurant la continuïtat operativa de la infraestructura tecnològica.',
        isCurrent: false
      },
      {
        id: 'invelon-pm',
        period: 'Juny 2024 - Desembre 2024',
        role: 'Hardware Setup & Project Manager',
        company: 'Invelon Technologies SL',
        description:
          'Gestió tècnica de projectes i configuració de hardware especialitzat, coordinant la implementació de solucions industrials.',
        isCurrent: false
      },
      {
        id: 'invelon-it-support',
        period: '2024',
        role: 'IT Support',
        company: 'Invelon Technologies SL',
        description: 'Suport tècnic de primer nivell i gestió de xarxes corporatives.',
        isCurrent: false
      }
    ]
  },

  education: {
    sectionTitle: 'Estudis',
    items: [
      {
        id: 'daw-ioc',
        period: '2026 - 2027',
        title: "Desenvolupament d'Aplicacions Web (DAW)",
        institution: 'Institut Obert de Catalunya (IOC)',
        description:
          "Cicle Formatiu de Grau Superior orientat al disseny, programació i desplegament d'aplicacions web.",
        modules: [
          'Bases de Dades',
          'Programació',
          "Desplegament d'Aplicacions Web",
          "Disseny d'Interfícies Web"
        ],
        note: "Amb pas previ per primer de DAW a l'Institut Caparrella."
      },
      {
        id: 'smix',
        period: 'Completat',
        title: 'Cicle Formatiu de Grau Mitjà en Sistemes Microinformàtics i Xarxes (SMIX)',
        institution: 'Formació Professional',
        description:
          'Instal·lació, configuració i manteniment de sistemes microinformàtics, xarxes locals i serveis IT.'
      },
      {
        id: 'eso',
        period: 'Completat',
        title: 'Educació Secundària Obligatòria (ESO)',
        institution: 'Educació Secundària',
        description: 'Formació acadèmica obligatòria.'
      }
    ],
    practiceArchivePath: 'activitats'
  },

  projects: {
    sectionNumber: '03.',
    title: 'Projectes',
    ctaLabel: "Parlem? Contacta'm",
    items: [
      {
        id: 'exemple-1',
        title: 'Exemple 1',
        type: 'Aplicació Web',
        description: "Projecte d'exemple",
        tags: ['HTML', 'CSS', 'JS'],
        image: 'fotos-portafoli/logo-ninite.png',
        liveUrl: null,
        repoUrl: null,
        comingSoon: false
      },
      {
        id: 'exemple-2',
        title: 'Exemple 2',
        type: 'Disseny UI/UX',
        description: "Projecte d'exemple",
        tags: ['Figma', 'UI Design'],
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
        liveUrl: null,
        repoUrl: null,
        comingSoon: false
      },
      {
        id: 'exemple-3',
        title: 'Exemple 3',
        type: '???',
        description: "Projecte d'exemple",
        tags: ['???', '???'],
        image: 'fotos-portafoli/logo-ninite.png',
        liveUrl: null,
        repoUrl: null,
        comingSoon: true,
        comingSoonLabel: 'Proximament...'
      }
    ]
  },

  resources: {
    title: 'Recursos!',
    subtitle: 'Aquest apartat servirà de repositori/biblioteca de recursos que vegui interesants o útils.',
    items: [
      {
        id: 'dead-links-checker',
        title: 'Dead links checker',
        backTitle: 'Dead links checker',
        shortDescription: 'Troba enllaços trencats.',
        description:
          'Eina online per analitzar el teu lloc web i detectar tots aquells enllaços que ja no funcionen (mirar links trencats).',
        url: 'https://www.deadlinkchecker.com/',
        image: 'images/dead_link_checker_logo.png'
      },
      {
        id: 'taw',
        title: 'Taw',
        backTitle: 'Taw',
        shortDescription: 'Accessibilitat web.',
        description:
          "Eina per comprovar l'accessibilitat de les pàgines web i assegurar que compleixen els estàndards per a tothom.",
        url: 'https://www.tawdis.net',
        image: 'images/taw_logo.png'
      },
      {
        id: 'vscode-online',
        title: 'VS Code Online',
        backTitle: 'Visual Studio Code ONLINE',
        shortDescription: 'Editor de codi al navegador.',
        description:
          "La versió lleugera del famós editor de Microsoft que s'executa totalment des del teu navegador preferit.",
        url: 'https://vscode.dev',
        image: 'images/vscode_logo.png'
      },
      {
        id: 'typingclub',
        title: 'Typingclub',
        backTitle: 'Typingclub',
        shortDescription: 'Practica la mecanografia.',
        description:
          'Plataforma interactiva i gratuïta per aprendre i millorar la teva velocitat i precisió escrivint amb el teclat.',
        url: 'https://www.typingclub.com',
        image: 'images/typingclub_logo.png'
      },
      {
        id: 'pcbuilds',
        title: 'PcBuilds',
        backTitle: 'PcBuilds',
        shortDescription: 'Càlcul de coll de botella.',
        description:
          'Calculadora especialitzada per analitzar el "cuello de botella" (bottleneck) entre els components del teu PC.',
        url: 'https://pc-builds.com',
        image: 'images/pcbuilds_logo.png'
      },
      {
        id: 'devdocs',
        title: 'DevDocs',
        backTitle: 'DevDocs',
        shortDescription: 'Documentació de programació.',
        description:
          'Una base de dades gegant que combina la documentació de TOTS els llenguatges de programació en una sola web.',
        url: 'https://devdocs.io',
        image: null
      },
      {
        id: 'bento-grids',
        title: 'Bento grids',
        backTitle: 'Bento grids',
        shortDescription: 'Idees de posicionament.',
        description:
          "Inspiració i idees per al posicionament d'elements en una pàgina web seguint l'estil de graella tipus Bento.",
        url: 'https://bentogrids.com',
        image: 'images/bentogrids_logo.png'
      },
      {
        id: 'codepen',
        title: 'CodePen',
        backTitle: 'CodePen',
        shortDescription: 'Practica front-end dev.',
        description:
          'Entorn social de desenvolupament per provar codi HTML, CSS i JavaScript i compartir-lo amb la comunitat.',
        url: 'https://codepen.io',
        image: 'images/codepen_logo.png'
      },
      {
        id: 'css-tricks',
        title: 'Css-Tricks',
        backTitle: 'Css-Tricks',
        shortDescription: 'Tips i trucos de CSS.',
        description:
          'El portal de referència per aprendre trucs avançats de disseny web i estar al dia amb les novetats de CSS.',
        url: 'https://css-tricks.com',
        image: 'images/csstricks_logo.png'
      },
      {
        id: 'icons8-editor',
        title: 'Iconos8 (Editor)',
        backTitle: 'Iconos8',
        shortDescription: "Canvia colors d'icones.",
        description:
          'Eina que et permet personalitzar i canviar els colors de les icones abans de descarregar-les.',
        url: 'https://icons8.com',
        image: 'images/icons8_logo.png'
      },
      {
        id: 'treesize',
        title: 'Tree size',
        backTitle: 'Tree size',
        shortDescription: 'Neteja el disc (Windows).',
        description:
          "Programa per a Windows que t'ajuda a veure quins fitxers ocupen més espai per netejar el teu disc dur.",
        url: 'https://www.jam-software.com/treesize_free',
        image: 'images/treesize_logo.png'
      },
      {
        id: 'uipath',
        title: 'Ui path',
        backTitle: 'Ui path',
        shortDescription: 'Automatització de processos.',
        description:
          "Plataforma per automatitzar processos, clics i entrades de teclat en l'entorn Windows de forma eficient.",
        url: 'https://www.uipath.com/product/studio',
        image: 'images/uipath_logo.png'
      },
      {
        id: 'icons8-library',
        title: 'Iconos8 (Biblioteca)',
        backTitle: 'Iconos8',
        shortDescription: 'Icones gratis i editables.',
        description:
          "Pàgina on pots trobar una gran varietat d'icones gratuïtes i editables en pràcticament tots els formats.",
        url: 'https://icons8.es/',
        image: 'images/icons8_logo.png'
      },
      {
        id: 'driverpackio',
        title: 'Driverpackio',
        backTitle: 'Driverpackio',
        shortDescription: 'Cerca de drivers.',
        description:
          "Servei de cerca i instal·lació de controladors (drivers) mitjançant l'ID de hardware del teu equip.",
        url: 'https://driverpack.io/',
        image: 'images/driverpack_logo.png'
      },
      {
        id: 'appetize',
        title: 'Appetize',
        backTitle: 'Appetize',
        shortDescription: 'Emulador de dispositius mòbils.',
        description:
          'Emulador online de dispositius mòbils ideal per fer captures de pantalla i provar aplicacions al navegador.',
        url: 'https://appetize.io',
        image: 'images/appetize_logo.png'
      },
      {
        id: 'windows-activator',
        title: 'Windows Activator',
        backTitle: 'Windows Github Activator',
        shortDescription: 'Activador de Windows (GitHub).',
        description:
          "Com el seu nom indica, un script de codi obert per a l'activació de productes Microsoft Windows.",
        url: 'https://github.com/massgravel/Microsoft-Activation-Scripts',
        image: 'images/github_logo.png'
      },
      {
        id: 'unattend-generator',
        title: 'Unattend Generator',
        backTitle: 'Generador Unattend',
        shortDescription: 'Instal·lacions desateses.',
        description:
          'Generador de fitxers de resposta per realitzar instal·lacions de Windows totalment desateses i personalitzades.',
        url: 'https://schneegans.de/windows/unattend-generator/',
        image: null
      }
    ]
  },

  contact: {
    sectionNumber: '05.',
    title: "Contacta'm",
    subtitle: 'Tens alguna pregunta o vols contactar amb mi? Emplena el formulari i et respondré tan aviat com pugui.',
    email: 'mcayueladolcet@gmail.com',
    mailto: 'mailto:mcayueladolcet@gmail.com',
    formFields: [
      { id: 'nom', name: 'nom', label: 'Nom', type: 'text', required: true },
      { id: 'correu', name: 'correu', label: 'Correu electrònic', type: 'email', required: true },
      { id: 'missatge', name: 'missatge', label: 'Missatge', type: 'textarea', rows: 5, required: true }
    ],
    submitLabel: 'Enviar Missatge',
    pendingSubmitMessage: 'En desenvolupament.. Disculpeu les molesties :(',
    socials: {
      github: {
        label: 'GitHub',
        url: 'https://github.com/mcayuela',
        icon: 'fotos-portafoli/Github.svg',
        available: true
      },
      linkedin: {
        label: 'LinkedIn',
        url: null,
        icon: 'fotos-portafoli/Linkedin.svg',
        available: false,
        unavailableMessage: 'Linkedin i CV temporalment no disponibles, estic treballant per millorar-los...'
      }
    },
    cv: {
      label: 'CV',
      url: null,
      available: false,
      unavailableMessage: 'Linkedin i CV temporalment no disponibles, estic treballant per millorar-los...'
    }
  }
};

export default portfolioData;
