import { env } from "process";

export const SITE_CONFIG = {
  name: "BJJ Elite Squad",
  tagline: "Brazilian Jiu-Jitsu • No-Gi • Freestyle Wrestling",
  description:
    "Professionele Brazilian Jiu-Jitsu training in Antwerpen. Gi, No-Gi en Open Mat voor alle niveaus.",
  url: "https://esbjj.be",
  ogImage: "/images/bjj-elite-squad-logo.jpg",
  twitterHandle: "@bjj_elite_squad",
  contact: {
    email: env.CONTACT_EMAIL || "Khamzat.isayev@hotmail.com",
    phone: "+32 466 44 68 55",
    instagram: "@bjj_elite_squad",
    address: "Krijgsbaan 118, 2640 Mortsel",
  },
  locations: [
    {
      name: "Mortsel",
      address: "Krijgsbaan 118, 2640 Mortsel",
      city: "Mortsel",
      postalCode: "2640",
      country: "België",
      lat: 51.1646,
      lng: 4.4545,
      googleMapsUrl: "https://maps.google.com/?q=Krijgsbaan+118,+2640+Mortsel",
    },
  ],
  openingHours: {
    monday: null,
    tuesday: "18:30-20:00",
    wednesday: "15:00-17:00",
    thursday: "18:30-20:00",
    friday: null,
    saturday: "10:00-17:30",
    sunday: "15:00-17:30",
  },
  foundedYear: 2021,
  keywords: [
    "BJJ",
    "Brazilian Jiu-Jitsu",
    "No-Gi",
    "Grappling",
    "MMA",
    "Martial Arts",
    "Wrestling",
    "Jiu-Jitsu Mortsel",
    "Jiu-Jitsu Antwerpen",
    "BJJ Belgium",
    "Vechtsport Antwerpen",
  ],
  analytics: {
    measurementId: "G-G8NNCE2E4V", // Google Analytics 4
    streamId: "15204359962",
  },
};

export const PRIVACY_POLICY_LAST_UPDATED = "5 juli 2026";

export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Disciplines", href: "/programs" },
  { name: "Schema", href: "/schedule" },
  { name: "Coaches", href: "/coaches" },
  { name: "Onze vechters", href: "/fighters" },
  { name: "Galerij", href: "/gallery" },
  { name: "Lidmaatschap", href: "/membership" },
  { name: "Contact", href: "/contact" },
];

export const DISCIPLINES = [
  {
    id: "gi",
    image: "/images/action/gi.jpg",
    imageAlt: "Khamzat en een leerling in gi vechten om de grip",
    imagePosition: "50% 40%",
    title: "Gi Jiu-Jitsu",
    subtitle: "Met kimono",
    description:
      "In de gi gebruik je de kimono om grip te krijgen en je tegenstander te controleren. Het tempo ligt lager, dus techniek telt zwaarder.",
    features: [
      "Grips zetten en breken",
      "Controle en posities",
      "Klassieke BJJ-technieken",
      "Doorgroeien via het bandensysteem",
    ],
    forWho: "Voor beginners en gevorderden die een stevige technische basis willen.",
  },
  {
    id: "nogi",
    image: "/images/action/mat.jpg",
    imageAlt: "Twee leden zitten tussen twee rondes op de mat",
    imagePosition: "60% 50%",
    title: "No-Gi Jiu-Jitsu",
    subtitle: "Zonder kimono",
    description:
      "Zonder kimono valt de stof weg om vast te houden. Alles draait om lichaamscontrole, worstelen en submissions, in een hoger tempo.",
    features: [
      "Bodylocks en lichaamscontrole",
      "Worstelen binnen het grappling",
      "Submissions vanuit beweging",
      "Bruikbaar in MMA",
    ],
    forWho: "Voor wie graag snel traint of MMA wil doen.",
  },
  {
    id: "wrestling",
    image: "/images/action/takedown.jpg",
    imageAlt: "Een takedown tijdens de training",
    imagePosition: "50% 8%",
    title: "Freestyle Wrestling",
    subtitle: "Van staand naar de grond",
    description:
      "Worstelen leert je het gevecht naar de grond te brengen en daar bovenop te blijven. Verwacht stevige conditietraining.",
    features: [
      "Takedowns inzetten en verdedigen",
      "Bovenop blijven",
      "Explosiviteit",
      "Conditie",
    ],
    forWho: "Voor wie sterker wil worden in takedowns en conditie.",
  },
];

export interface Session {
  time: string;
  type: string;
  /** Used by the filter above the schedule. */
  tags: string[];
  level: string;
  location: string;
  address: string;
}

export const SCHEDULE: { day: string; sessions: Session[] }[] = [
  {
    day: "Maandag",
    sessions: [
      {
        time: "19:00 - 20:30",
        type: "Gi Jiu-Jitsu",
        tags: ["Gi"],
        level: "Alle niveaus",
        location: "Mortsel",
        address: "Krijgsbaan 118, 2640 Mortsel",
      },
      {
        time: "19:00 - 20:30",
        type: "Boxing",
        tags: ["Boxing"],
        level: "Alle niveaus",
        location: "Mortsel",
        address: "Krijgsbaan 118, 2640 Mortsel",
      },
    ],
  },
  {
    day: "Dinsdag",
    sessions: [
      {
        time: "17:00 - 18:30",
        type: "MMA",
        tags: ["MMA"],
        level: "Alle niveaus",
        location: "Mortsel",
        address: "Krijgsbaan 118, 2640 Mortsel",
      },
    ],
  },
  {
    day: "Woensdag",
    sessions: [
      {
        time: "19:00 - 20:30",
        type: "Gi Jiu-Jitsu + Wrestling",
        tags: ["Gi", "Wrestling"],
        level: "Alle niveaus",
        location: "Mortsel",
        address: "Krijgsbaan 118, 2640 Mortsel",
      },
    ],
  },
  {
    day: "Donderdag",
    sessions: [],
  },
  {
    day: "Vrijdag",
    sessions: [],
  },
  {
    day: "Zaterdag",
    sessions: [
      {
        time: "12:00 - 13:30",
        type: "Boxing",
        tags: ["Boxing"],
        level: "Alle niveaus",
        location: "Mortsel",
        address: "Krijgsbaan 118, 2640 Mortsel",
      },
      {
        time: "14:00 - 15:30",
        type: "No-Gi Jiu-Jitsu + Wrestling",
        tags: ["No-Gi", "Wrestling"],
        level: "Alle niveaus",
        location: "Mortsel",
        address: "Krijgsbaan 118, 2640 Mortsel",
      },
    ],
  },
  {
    day: "Zondag",
    sessions: [
      {
        time: "16:00 - 18:00",
        type: "MMA",
        tags: ["MMA"],
        level: "Alle niveaus",
        location: "Mortsel",
        address: "Krijgsbaan 118, 2640 Mortsel",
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
    bio: "Met 10 jaar wrestling achtergrond en talloze wedstrijden, brengt Khamzat nu al 10 jaar zijn expertise naar Jiu-Jitsu. Hij is zeer actief op zowel nationaal als internationaal niveau en combineert de kracht van het worstelen met de techniek van BJJ.",
    achievements: [
      "3x Belgian champion Gi & No-Gi",
      "Pan European 2018 Gi en NoGi champion",
      "AGF European Championships NoGi champion",
      "First place AJP Paris open",
      "First place IBJJF London Open",
      "Third place NAGA",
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
    specialization: "Gi/No-Gi Jiu-Jitsu + Judo",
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
    price: "€50",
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
    cta: "Word lid",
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
    cta: "Plan je proefles",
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

export const KIDS_FIGHTERS = [
  {
    id: 1,
    name: "Fighter",
    age: 10,
    belt: "Grey-White Belt",
    weightClass: "35kg",
    image: "/images/fighters/kids/fighter_kids1.jpeg",
    specialty: "Gi",
  },
  {
    id: 2,
    name: "Fighter",
    age: 11,
    belt: "Grey-White Belt",
    weightClass: "38kg",
    image: "/images/fighters/kids/fighter_kids2.jpeg",
    specialty: "No-Gi",
  },
  {
    id: 3,
    name: "Noah Jansen",
    age: 12,
    belt: "Grey-Black Belt",
    weightClass: "42kg",
    image: "/images/fighters/kids/fighter_kids3.jpeg",
    specialty: "Gi",
  },
  {
    id: 4,
    name: "Fighter",
    age: 9,
    belt: "Grey Belt",
    weightClass: "32kg",
    image: "/images/fighters/kids/fighter_kids4.jpeg",
    specialty: "Gi",
  },
  {
    id: 5,
    name: "Fighter",
    age: 12,
    belt: "Grey-Black Belt",
    weightClass: "44kg",
    image: "/images/fighters/kids/fighter_kids5.jpeg",
    specialty: "No-Gi",
  },
  {
    id: 6,
    name: "Fighter",
    age: 10,
    belt: "Grey-White Belt",
    weightClass: "36kg",
    image: "/images/fighters/kids/fighter_kids6.jpeg",
    specialty: "Gi",
  },
  {
    id: 7,
    name: "Fighter",
    age: 11,
    belt: "Yellow Belt",
    weightClass: "40kg",
    image: "/images/fighters/kids/fighter_kids7.jpeg",
    specialty: "No-Gi",
  },
];

export const ADULT_FIGHTERS = [
  {
    id: 9,
    name: "Ramazan Torkaev",
    age: 34,
    belt: "Purple Belt",
    weightClass: "75kg",
    image: "/images/fighters/adults/Ramazan2.jpeg",
    specialty: "Gi",
  },
  {
    id: 10,
    name: "Artur Aroian",
    age: 19,
    belt: "Blue Belt",
    weightClass: "80kg",
    image: "/images/fighters/adults/Artur2.jpeg",
    specialty: "Gi",
  },
  {
    id: 11,
    name: "Daud Serbiyev",
    age: 16,
    belt: "Blue Belt",
    weightClass: "70kg",
    image: "/images/coaches/Daud2.jpeg",
    specialty: "Gi",
  },
  {
    id: 12,
    name: "Ahmad",
    age: 16,
    belt: "Blue Belt",
    weightClass: "70kg",
    image: "/images/fighters/adults/Ahmad1.jpeg",
    specialty: "Gi",
  },
  {
    id: 13,
    name: "Taha Ertugrul",
    age: 16,
    belt: "Blue Belt",
    weightClass: "60kg",
    image: "/images/fighters/adults/Taha1.jpg",
    specialty: "No-Gi",
    imagePosition: "80% 20%",
  },
  {
    id: 14,
    name: "Ferre Bouckaert",
    age: 16,
    belt: "Blue Belt",
    weightClass: "65kg",
    image: "/images/fighters/adults/Ferre1.jpeg",
    specialty: "Gi",
  },
  {
    id: 15,
    name: "Mohammed",
    age: 16,
    belt: "white Belt",
    weightClass: "73kg",
    image: "/images/fighters/adults/Mohammed1.jpeg",
    specialty: "Gi",
  },
  {
    id: 16,
    name: "Ömer Akdeniz",
    age: 21,
    belt: "white Belt",
    weightClass: "70kg",
    image: "/images/fighters/adults/Omer1.jpeg",
    specialty: "No-Gi",
  },
  {
    id: 17,
    name: "Azim",
    age: 17,
    belt: "white Belt",
    weightClass: "88kg",
    image: "/images/fighters/adults/Azim.jpeg",
    specialty: "No-Gi",
  },
  {
    id: 18,
    name: "Jean",
    age: 19,
    belt: "Blue Belt",
    weightClass: "65kg",
    image: "/images/fighters/adults/Jean1.jpeg",
    specialty: "Gi",
  },
  {
    id: 19,
    name: "Fighter",
    age: 29,
    belt: "Brown Belt",
    weightClass: "79kg",
    image: "/images/fighters/adults/fighter1.jpeg",
    specialty: "No-Gi",
  },
  {
    id: 20,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter2.jpeg",
    specialty: "Gi",
  },
  {
    id: 21,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter3.jpeg",
    specialty: "Gi",
  },
  {
    id: 22,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter4.jpeg",
    specialty: "Gi",
  },
  {
    id: 23,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter5.jpeg",
    specialty: "Gi",
  },
  {
    id: 24,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter6.jpeg",
    specialty: "Gi",
  },
  {
    id: 25,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter7.jpeg",
    specialty: "Gi",
  },
  {
    id: 26,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter8.jpeg",
    specialty: "Gi",
  },
  {
    id: 27,
    name: "Fighter",
    age: 18,
    belt: "Blue Belt",
    weightClass: "61kg",
    image: "/images/fighters/adults/fighter9.jpeg",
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
