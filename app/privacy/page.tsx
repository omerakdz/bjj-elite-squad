"use client";

import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Shield, Cookie, Database, Lock, Mail } from "lucide-react";
import { PRIVACY_POLICY_LAST_UPDATED, SITE_CONFIG } from "@/lib/constants";

const email = SITE_CONFIG.contact.email;

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black">
      <Section className="pt-32 pb-20">
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600/20 rounded-full mb-6">
                <Shield className="h-10 w-10 text-red-500" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Privacybeleid
              </h1>
              <p className="text-gray-400 text-lg">
                Laatst bijgewerkt: {PRIVACY_POLICY_LAST_UPDATED}
              </p>
            </div>

            {/* Content */}
            <div className="space-y-12">
              {/* Introduction */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4">1. Introductie</h2>
                <p className="text-gray-400 leading-relaxed">
                  BJJ Elite Squad ("wij", "ons") respecteert uw privacy en is toegewijd aan het
                  beschermen van uw persoonlijke gegevens. Dit privacybeleid legt uit hoe wij
                  omgaan met informatie wanneer u onze website bezoekt.
                </p>
              </div>

              {/* Data Collection */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Database className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      2. Welke gegevens verzamelen wij?
                    </h2>
                  </div>
                </div>
                <div className="space-y-4 text-gray-400">
                  <p className="leading-relaxed">
                    <strong className="text-white">Lokale opslag:</strong> We gebruiken de lokale
                    opslag van uw browser om voorkeuren op te slaan, zoals uw cookie-keuze en
                    admin modus status. Deze gegevens verlaten nooit uw apparaat.
                  </p>
                  <p className="leading-relaxed">
                    <strong className="text-white">Google Analytics:</strong> We gebruiken Google
                    Analytics 4 om bezoekersstatistieken te verzamelen (pagina views, gebruikersgedrag).
                    Deze data wordt geanonimiseerd en alleen verzameld met uw expliciete toestemming
                    via de cookie banner.
                  </p>
                  <p className="leading-relaxed">
                    <strong className="text-white">Contactformulier:</strong> Als u het
                    contactformulier gebruikt, verzamelen we alleen de informatie die u vrijwillig
                    verstrekt (naam, email, bericht).
                  </p>
                </div>
              </div>

              {/* Cookies */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cookie className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">3. Cookies en Tracking</h2>
                  </div>
                </div>
                <div className="space-y-4 text-gray-400">
                  <p className="leading-relaxed">
                    <strong className="text-white">Essentiële lokale opslag:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Onthouden van uw cookie-keuze</li>
                    <li>Admin modus sessie (alleen voor trainers)</li>
                  </ul>
                  <p className="leading-relaxed mt-4">
                    <strong className="text-white">Analytics Cookies (opt-in):</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong className="text-white">Google Analytics (_ga, _gid):</strong> Voor het meten van website verkeer en gebruikersgedrag</li>
                    <li>IP-adressen worden geanonimiseerd (laatste octet verwijderd)</li>
                    <li>Bewaartermijn: 2 jaar (Google Analytics cookies)</li>
                    <li>Alleen actief na uw expliciete toestemming</li>
                  </ul>
                  <p className="leading-relaxed mt-4">
                    U kunt uw cookie voorkeuren op elk moment wijzigen door uw lokale opslag te wissen
                    in uw browser instellingen. De cookie banner zal dan opnieuw verschijnen.
                  </p>
                </div>
              </div>

              {/* Data Usage */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lock className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      4. Hoe gebruiken wij uw gegevens?
                    </h2>
                  </div>
                </div>
                <div className="space-y-4 text-gray-400">
                  <p className="leading-relaxed">
                    We gebruiken de verzamelde informatie alleen voor:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Het verbeteren van de gebruikerservaring</li>
                    <li>Het beantwoorden van contactverzoeken</li>
                    <li>Admin functionaliteit voor trainers</li>
                  </ul>
                  <p className="leading-relaxed">
                    <strong className="text-white">We verkopen, verhuren of delen uw gegevens
                      nooit met derden.</strong>
                  </p>
                </div>
              </div>

              {/* Rights */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4">5. Uw rechten (AVG/GDPR)</h2>
                <div className="space-y-4 text-gray-400">
                  <p className="leading-relaxed">Onder de AVG heeft u de volgende rechten:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      <strong className="text-white">Recht op inzage:</strong> u mag vragen welke
                      gegevens we van u hebben
                    </li>
                    <li>
                      <strong className="text-white">Recht op rectificatie:</strong> u mag vragen
                      om onjuiste gegevens te corrigeren
                    </li>
                    <li>
                      <strong className="text-white">Recht op verwijdering:</strong> u mag vragen
                      om uw gegevens te verwijderen
                    </li>
                    <li>
                      <strong className="text-white">Recht op dataportabiliteit:</strong> u mag
                      een kopie van uw gegevens opvragen
                    </li>
                    <li>
                      <strong className="text-white">Recht van bezwaar:</strong> u mag bezwaar
                      maken tegen verwerking van uw gegevens
                    </li>
                  </ul>
                  <p className="leading-relaxed mt-4">
                    Omdat we zo min mogelijk gegevens verzamelen, worden deze rechten grotendeels
                    automatisch gewaarborgd. U kunt uw lokale opslag op elk moment zelf wissen via
                    uw browser instellingen.
                  </p>
                </div>
              </div>

              {/* Security */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4">6. Beveiliging</h2>
                <p className="text-gray-400 leading-relaxed">
                  We nemen passende technische en organisatorische maatregelen om uw gegevens te
                  beschermen tegen verlies, misbruik of ongeautoriseerde toegang. Alle
                  verbindingen met onze website zijn versleuteld via HTTPS.
                </p>
              </div>

              {/* Third Parties */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4">7. Externe diensten</h2>
                <div className="space-y-4 text-gray-400">
                  <p className="leading-relaxed">
                    Onze website gebruikt de volgende externe diensten:
                  </p>
                  <ul className="list-disc list-inside space-y-3 ml-4">
                    <li>
                      <strong className="text-white">Google Analytics:</strong> Voor het analyseren van
                      website verkeer en gebruikersgedrag. Data wordt geanonimiseerd en alleen verzameld
                      met uw toestemming. Privacybeleid:
                      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
                        className="text-red-500 hover:text-red-400 underline ml-1">
                        Google Privacy Policy
                      </a>
                    </li>
                    <li>
                      <strong className="text-white">Supabase:</strong> Voor het opslaan van
                      publieke informatie over onze vechters en galerij foto's. Deze gegevens zijn
                      publiek toegankelijk en bevatten geen persoonlijke informatie van bezoekers.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">8. Contact</h2>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Voor vragen over dit privacybeleid of het gebruik van uw gegevens, kunt u
                  contact met ons opnemen via:
                </p>
                <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4">
                  <p className="text-white font-semibold mb-2">BJJ Elite Squad</p>
                  <p className="text-gray-400">Email: {email}</p>
                </div>
              </div>

              {/* Changes */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                  9. Wijzigingen in dit beleid
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  We kunnen dit privacybeleid van tijd tot tijd bijwerken. De datum "Laatst
                  bijgewerkt" bovenaan deze pagina geeft aan wanneer dit beleid voor het laatst is
                  gewijzigd. We raden u aan deze pagina regelmatig te controleren voor eventuele
                  wijzigingen.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
