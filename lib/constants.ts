import { env } from "process";

export const SITE_CONFIG = {
  name: "BJJ Elite Squad",
  tagline: "Brazilian Jiu-Jitsu • No-Gi • Freestyle Wrestling",
  description:
    "Professionele Brazilian Jiu-Jitsu training in Antwerpen. Gi, No-Gi en Open Mat voor alle niveaus.",
  contact: {
    email: env.CONTACT_EMAIL || "Khamzat.isayev@hotmail.com",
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
      "3x Belgian champion Gi & No-Gi",
      "Pan European 2018 Gi en NoGi champion",
      "AGF European Championships NoGi champion  ",
      "first place AJP Paris open",
      "first place IBJJF London Open",
      "third place NAGA",
    ],
    image: "/images/coaches/Khamzat2.jpeg",
  },
  {
    id: "ramazan",
    name: "Ramazan Torkaev",
    belt: "Purple Belt",
    years: "20+ jaar ervaring",
    specialization: "Gi/No-Gi Jiu-Jitsu + Wrestling",
    bio: "Ervaren worstelaar en paarse band in BJJ, competitief ingesteld en altijd op zoek naar nieuwe uitdagingen op de mat.",
    achievements: [
      "Belgian Champion",
      "Second place AGF Brugge",
      "Third place European Cup Dusseldorf",
      "First place Titans tournament Lier Gi + NoGi",
    ],
    image: "/images/coaches/Ramazan1.jpeg",
  },
  {
    id: "daud",
    name: "Daud Serbiyev",
    belt: "Blue Belt",
    years: "6 jaar ervaring",
    specialization: "Gi/No-Gi Jiu-Jitsu",
    bio: "Hulpcoach en enthousiaste student met 6 jaar ervaring in Gi/No-Gi Jiu-Jitsu. Meervoudig Belgisch kampioen Gi en altijd klaar om kennis en technieken te delen tijdens de training.",
    achievements: ["3x Belgian champion Gi"],
    image: "/images/coaches/Daud2.jpeg",
  },
  {
    id: "artur",
    name: "Artur Aroian",
    belt: "Blue Belt",
    years: "4 jaar ervaring",
    specialization: "Gi/No-Gi Jiu-Jitsu  + Judo",
    bio: "Hulpcoach en toegewijde student met 4 jaar ervaring in Gi/No-Gi Jiu-Jitsu en Judo, altijd gemotiveerd om te leren en anderen te helpen op de mat.",
    achievements: [],
    image: "/images/coaches/Artur1.jpeg",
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
  // Kids 13-
  {
    id: 1,
    name: "Ayaan Patel",
    age: 10,
    belt: "Grey-White Belt",
    weightClass: "35kg",
    image: "/images/fighters/kid1.webp",
    specialty: "Gi",
  },
  {
    id: 2,
    name: "Luna Martinez",
    age: 11,
    belt: "Grey-White Belt",
    weightClass: "38kg",
    image: "/images/fighters/kid2.webp",
    specialty: "No-Gi",
  },
  {
    id: 3,
    name: "Noah Jansen",
    age: 12,
    belt: "Grey-Black Belt",
    weightClass: "42kg",
    image: "/images/fighters/kid3.webp",
    specialty: "Gi",
  },
  {
    id: 4,
    name: "Zara Ahmed",
    age: 9,
    belt: "Grey Belt",
    weightClass: "32kg",
    image: "/images/fighters/kid4.webp",
    specialty: "Gi",
  },
  {
    id: 5,
    name: "Lucas van Dijk",
    age: 12,
    belt: "Grey-Black Belt",
    weightClass: "44kg",
    image: "/images/fighters/kid5.webp",
    specialty: "No-Gi",
  },
  {
    id: 6,
    name: "Mila Bakker",
    age: 10,
    belt: "Grey-White Belt",
    weightClass: "36kg",
    image: "/images/fighters/kid6.webp",
    specialty: "Gi",
  },
  {
    id: 7,
    name: "Finn de Jong",
    age: 11,
    belt: "Yellow Belt",
    weightClass: "40kg",
    image: "/images/fighters/kid7.webp",
    specialty: "No-Gi",
  },
  {
    id: 8,
    name: "Sophie Chen",
    age: 12,
    belt: "Yellow Belt",
    weightClass: "43kg",
    image: "/images/fighters/kid8.webp",
    specialty: "Gi",
  },

  // 13+
  {
    id: 9,
    name: "Mike de Vries",
    age: 25,
    belt: "Blue Belt",
    weightClass: "77kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "No-Gi",
  },
  {
    id: 10,
    name: "Sarah Johnson",
    age: 22,
    belt: "Purple Belt",
    weightClass: "62kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
  {
    id: 11,
    name: "Alex Vermeulen",
    age: 28,
    belt: "Brown Belt",
    weightClass: "84kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "MMA",
  },
  {
    id: 12,
    name: "Lisa Chen",
    age: 20,
    belt: "Blue Belt",
    weightClass: "57kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
  {
    id: 13,
    name: "Tom Janssen",
    age: 26,
    belt: "Purple Belt",
    weightClass: "92kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "No-Gi",
  },
  {
    id: 14,
    name: "Emma Bakker",
    age: 19,
    belt: "Blue Belt",
    weightClass: "65kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
  {
    id: 15,
    name: "David Torres",
    age: 24,
    belt: "Purple Belt",
    weightClass: "73kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "No-Gi",
  },
  {
    id: 16,
    name: "Nina Peeters",
    age: 21,
    belt: "Blue Belt",
    weightClass: "59kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
  {
    id: 17,
    name: "Kevin Smit",
    age: 27,
    belt: "Brown Belt",
    weightClass: "88kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "MMA",
  },
  {
    id: 18,
    name: "Anna de Wit",
    age: 23,
    belt: "Purple Belt",
    weightClass: "56kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "Gi",
  },
  {
    id: 19,
    name: "Marco Silva",
    age: 29,
    belt: "Brown Belt",
    weightClass: "79kg",
    image: "/images/coaches/hasbulla.webp",
    specialty: "No-Gi",
  },
  {
    id: 20,
    name: "Laura Visser",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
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
