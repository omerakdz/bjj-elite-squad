export const SITE_CONFIG = {
  name: "BJJ Elite Squad",
  tagline: "Brazilian Jiu-Jitsu • No-Gi • Freestyle Wrestling",
  description:
    "Professionele Brazilian Jiu-Jitsu training in Antwerpen. Gi, No-Gi en Open Mat voor alle niveaus.",
  contact: {
    email: "/",
    phone: "/",
    whatsapp: "/",
    instagram: "@bjj_elite_squad",
    address:
      "Lier (Kesselsesteenweg 87, 2500 Lier) & Hoboken (Hertoglei 1, 2660 Antwerpen)",
  },
  locations: [
    {
      name: "Lier",
      address: "Kesselsesteenweg 87, 2500 Lier",
    },
    {
      name: "Hoboken",
      address: "Hertoglei 1, 2660 Antwerpen",
    },
  ],
};

export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Disciplines", href: "/programs" },
  { name: "Schema", href: "/schedule" },
  { name: "Coaches", href: "/coaches" },
  { name: "Onze Vechters", href: "/fighters" },
  { name: "Galerij", href: "/gallery" },
  { name: "Lidmaatschap", href: "/membership" },
  { name: "Contact", href: "/contact" },
];

export const DISCIPLINES = [
  {
    id: "gi",
    title: "Gi Jiu-Jitsu",
    subtitle: "Traditioneel Brazilian Jiu-Jitsu met kimono",
    description:
      "Focus op techniek, grips en discipline. Leer de traditionele kunst van Brazilian Jiu-Jitsu met de gi (kimono). Perfecte basis voor alle grappling disciplines.",
    features: [
      "Technische precision",
      "Grip fighting & control",
      "Klassieke BJJ technieken",
      "Belt progression systeem",
    ],
    forWho:
      "Perfect voor beginners en gevorderden die de fundamenten willen beheersen",
    icon: "gi",
    color: "blue",
  },
  {
    id: "nogi",
    title: "No-Gi Jiu-Jitsu",
    subtitle: "Sneller, explosiever, MMA-gericht",
    description:
      "BJJ zonder kimono - sneller tempo, meer dynamisch. Focus op body control, wrestling en submissions. Essentieel voor MMA fighters.",
    features: [
      "Hoog tempo & dynamisch",
      "Wrestling integration",
      "Body lock control",
      "MMA applicable",
    ],
    forWho:
      "Ideaal voor fighters, atleten en iedereen die snel wil leren vechten",
    icon: "nogi",
    color: "red",
  },
  {
    id: "wrestling",
    title: "Freestyle Wrestling",
    subtitle: "Explosieve takedowns & grappling base",
    description:
      "Bouw een sterke grappling foundation met freestyle wrestling. Focus op takedowns, explosiviteit en top control.",
    features: [
      "Explosive takedowns",
      "Superior conditioning",
      "Dominant top position",
      "Mental toughness",
    ],
    forWho:
      "Voor atleten die hun takedown game en fysieke conditie naar een hoger niveau willen",
    icon: "wrestling",
    color: "gold",
  },
];

export const SCHEDULE = [
  {
    day: "Maandag",
    sessions: [],
  },
  {
    day: "Dinsdag",
    sessions: [
      {
        time: "18:30 - 20:00",
        type: "Gi",
        level: "All Levels",
        coach: "Coach",
        location: "Hoboken",
        address: "Hertoglei 1, 2660 Antwerpen",
      },
    ],
  },
  {
    day: "Woensdag",
    sessions: [
      {
        time: "15:00 - 17:00",
        type: "Open Mat",
        level: "All Levels",
        coach: "Free Training",
        location: "Lier",
        address: "Kesselsesteenweg 87, 2500 Lier",
      },
    ],
  },
  {
    day: "Donderdag",
    sessions: [
      {
        time: "18:30 - 20:00",
        type: "No-Gi",
        level: "All Levels",
        coach: "Coach",
        location: "Hoboken",
        address: "Hertoglei 1, 2660 Antwerpen",
      },
    ],
  },
  {
    day: "Vrijdag",
    sessions: [],
  },
  {
    day: "Zaterdag",
    sessions: [
      {
        time: "10:00 - 12:00",
        type: "Open Mat",
        level: "All Levels",
        coach: "Free Training",
        location: "Hoboken",
        address: "Hertoglei 1, 2660 Antwerpen",
      },
      {
        time: "15:00 - 16:00",
        type: "Gi",
        level: "Kids",
        coach: "Coach",
        location: "Lier",
        address: "Kesselsesteenweg 87, 2500 Lier",
      },
      {
        time: "16:00 - 17:30",
        type: "Gi",
        level: "All Levels",
        coach: "Coach",
        location: "Lier",
        address: "Kesselsesteenweg 87, 2500 Lier",
      },
    ],
  },
  {
    day: "Zondag",
    sessions: [
      {
        time: "15:00 - 16:00",
        type: "No-Gi",
        level: "Kids",
        coach: "Coach",
        location: "Lier",
        address: "Kesselsesteenweg 87, 2500 Lier",
      },
      {
        time: "16:00 - 17:30",
        type: "No-Gi",
        level: "All Levels",
        coach: "Coach",
        location: "Lier",
        address: "Kesselsesteenweg 87, 2500 Lier",
      },
    ],
  },
];

export const COACHES = [
  {
    id: "khamzat",
    name: "Khamzat Issaev",
    belt: "Brown Belt",
    years: "20+ jaar ervaring",
    specialization: "Gi/No-Gi Jiu-Jitsu + Wrestling",
    bio: "Met 10 jaar wrestling achtergrond en talloze wedstrijden, brengt Khamzat nu al 10 jaar zijn expertise naar Jiu-Jitsu. Hij is zeer actief op zowel nationaal als internationaal niveau en combineert zijn wrestling power met technische BJJ precision. Een gedreven coach die zijn passie voor competitie deelt met zijn studenten.",
    achievements: [
      "2x IBJJF European Champion",
      "Brown Belt sinds 2025",
      "10x Belgian Champion",
    ],
    image: "/images/coaches/Khamzat1.jpeg",
  },
  {
    id: "marcus",
    name: "Marcus van Dijk",
    belt: "Brown Belt No-Gi",
    years: "10+ jaar ervaring",
    specialization: "No-Gi & MMA",
    bio: "Marcus combineert No-Gi BJJ met MMA ervaring. Specialist in explosieve technieken en fight preparation.",
    achievements: [
      "ADCC European Trials Finalist",
      "10+ MMA fights",
      "No-Gi Specialist",
    ],
    image: "/images/coaches/marcus.jpg",
  },
  {
    id: "dmitri",
    name: "Dmitri Volkov",
    belt: "Wrestling Coach",
    years: "12+ jaar ervaring",
    specialization: "Freestyle Wrestling",
    bio: "Voormalig competitief wrestler uit Rusland. Brengt old-school wrestling discipline en moderne technieken samen.",
    achievements: [
      "National Wrestling Champion Russia",
      "Olympic training background",
      "Conditioning specialist",
    ],
    image: "/images/coaches/dmitri.jpg",
  },
];

export const RECENT_ACHIEVEMENTS = [
  {
    id: 1,
    title: "Goud op Belgian Open",
    description: "Alex Vermeulen wint de 84kg divisie Brown Belt",
    date: "Januari 2026",
    type: "competition",
    icon: "trophy",
  },
  {
    id: 2,
    title: "3 Nieuwe Purple Belts",
    description: "Tom, Lisa en Emma promoveren naar purple belt",
    date: "December 2025",
    type: "promotion",
    icon: "award",
  },
  {
    id: 3,
    title: "IBJJF European Open",
    description: "Team BJJ Elite Squad behaalt 5 medailles",
    date: "November 2025",
    type: "competition",
    icon: "trophy",
  },
  {
    id: 4,
    title: "Eerste Blue Belt Kids",
    description: "Twee van onze jongste leden behalen hun blue belt",
    date: "Oktober 2025",
    type: "promotion",
    icon: "award",
  },
  {
    id: 5,
    title: "No-Gi Nationals",
    description: "Sarah Johnson wint zilver in 62kg divisie",
    date: "September 2025",
    type: "competition",
    icon: "trophy",
  },
  {
    id: 6,
    title: "100+ Leden Milestone",
    description: "BJJ Elite Squad groeit naar meer dan 100 actieve leden",
    date: "Augustus 2025",
    type: "milestone",
    icon: "users",
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: "monthly",
    name: "Lidmaatschap",
    price: "€40",
    period: "per maand",
    description: "Volledige toegang tot alle trainingen",
    features: [
      "Onbeperkt trainen",
      "Alle disciplines (Gi/No-Gi/Wrestling)",
      "Alle niveaus",
      "Gratis proefles",
      "Maandelijks opzegbaar",
    ],
    popular: true,
    cta: "Word Lid",
  },
  {
    id: "trial",
    name: "Proefles",
    price: "Gratis",
    period: "eenmalig",
    description: "Probeer een training zonder verplichting",
    features: [
      "Kies je eigen training",
      "Geen ervaring nodig",
      "Persoonlijke introductie",
      "Geen kosten",
      "Geen verplichtingen",
    ],
    popular: false,
    cta: "Plan Nu",
  },
];

export const FAQ = [
  {
    question: "Moet ik ervaring hebben?",
    answer:
      "Nee! We hebben speciale beginnerslessen en onze coaches begeleiden je vanaf dag 1.",
  },
  {
    question: "Wat moet ik meenemen?",
    answer:
      "Voor je eerste les: sportkleding en water. Gi's en rashguards kun je later aanschaffen of bij ons huren.",
  },
  {
    question: "Hoe vaak moet ik trainen?",
    answer:
      "We adviseren minimaal 2-3x per week voor goede progressie, maar je mag zoveel trainen als je wilt.",
  },
  {
    question: "Kan ik op proef komen?",
    answer:
      "Ja! Je eerste les is altijd gratis. Geen verplichtingen, gewoon komen kijken of BJJ iets voor jou is.",
  },
];

export const FIGHTERS = [
  {
    id: 1,
    name: "Mike de Vries",
    belt: "Blue Belt",
    weightClass: "77kg",
    record: "3-1-0",
    image: "/images/coaches/hasbulla.webp",
    specialty: "No-Gi",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    belt: "Purple Belt",
    weightClass: "62kg",
    record: "5-2-0",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
  {
    id: 3,
    name: "Alex Vermeulen",
    belt: "Brown Belt",
    weightClass: "84kg",
    record: "8-3-0",
    image: "/images/coaches/hasbulla.webp",
    specialty: "MMA",
  },
  {
    id: 4,
    name: "Lisa Chen",
    belt: "Blue Belt",
    weightClass: "57kg",
    record: "2-0-0",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
  {
    id: 5,
    name: "Tom Janssen",
    belt: "Purple Belt",
    weightClass: "92kg",
    record: "6-4-1",
    image: "/images/coaches/hasbulla.webp",
    specialty: "No-Gi",
  },
  {
    id: 6,
    name: "Emma Bakker",
    belt: "Blue Belt",
    weightClass: "65kg",
    record: "1-1-0",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    category: "competition",
    title: "IBJJF European Championship",
    description: "Onze vechters in actie tijdens het Europees Kampioenschap",
    image: "/images/group-photos/group1.jpeg",
  },
  {
    id: 2,
    category: "training",
    title: "No-Gi Sparring",
    description: "Intensieve sparring sessie tijdens de No-Gi training",
    image: "/images/group-photos/group2.jpeg",
  },
  {
    id: 3,
    category: "competition",
    title: "Lokaal Toernooi Antwerpen",
    description: "Teamfoto na een succesvol toernooi in Antwerpen",
    image: "/images/group-photos/group3.jpeg",
  },
  {
    id: 4,
    category: "training",
    title: "Gi Training",
    description: "Techniek drilling tijdens de Gi class",
    image: "/images/group-photos/group1.jpeg",
  },
  {
    id: 5,
    category: "competition",
    title: "Open Mat Competition",
    description: "Vriendschappelijke competitie tijdens open mat",
    image: "/images/group-photos/group2.jpeg",
  },
  {
    id: 6,
    category: "training",
    title: "Kids Class",
    description: "Onze jongste leden leren de basics",
    image: "/images/group-photos/group3.jpeg",
  },
];
