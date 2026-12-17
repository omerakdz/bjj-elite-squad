"use client";

import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { PRIVACY_POLICY_LAST_UPDATED, SITE_CONFIG } from "@/lib/constants";

const email = SITE_CONFIG.contact.email;

export default function PrivacyPage() {
  return (
    <div>
      <Section className="!pt-36 pb-20 md:!pt-44">
        <Container>
          <div className="max-w-3xl">
            {/* Header */}
            <div className="mb-12">
              <h1 className="display mb-6 text-[min(13.5vw,7rem)]">
                Privacybeleid
              </h1>
              <p className="text-steel">
                Laatst bijgewerkt: {PRIVACY_POLICY_LAST_UPDATED}
              </p>
            </div>

            {/* Content */}
            <div>
              {/* Introduction */}
              <div className="border-t border-line py-8">
                <h2 className="mb-4 text-2xl font-bold">1. Introductie</h2>
                <p className="leading-relaxed">
                  BJJ Elite Squad ("wij", "ons") respecteert uw privacy en is toegewijd aan het
                  beschermen van uw persoonlijke gegevens. Dit privacybeleid legt uit hoe wij
                  omgaan met informatie wanneer u onze website bezoekt.
                </p>
              </div>

              {/* Data Collection */}
              <div className="border-t border-line py-8">
                <div className="mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">
                      2. Welke gegevens verzamelen wij?
                    </h2>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="leading-relaxed">
                    <strong>Lokale opslag:</strong> We gebruiken de lokale
                    opslag van uw browser om voorkeuren op te slaan, zoals uw cookie-keuze en
                    admin modus status. Deze gegevens verlaten nooit uw apparaat.
                  </p>
                  <p className="leading-relaxed">
                    <strong>Google Analytics:</strong> We gebruiken Google
                    Analytics 4 om bezoekersstatistieken te verzamelen (pagina views, gebruikersgedrag).
                    Deze data wordt geanonimiseerd en alleen verzameld met uw expliciete toestemming
                    via de cookie banner.
                  </p>
                  <p className="leading-relaxed">
                    <strong>Contactformulier:</strong> Als u het
                    contactformulier gebruikt, verzamelen we alleen de informatie die u vrijwillig
                    verstrekt (naam, email, bericht).
                  </p>
                </div>
              </div>

              {/* Cookies */}
              <div className="border-t border-line py-8">
                <div className="mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">3. Cookies en Tracking</h2>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="leading-relaxed">
                    <strong>Essentiële lokale opslag:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Onthouden van uw cookie-keuze</li>
                    <li>Admin modus sessie (alleen voor trainers)</li>
                  </ul>
                  <p className="leading-relaxed mt-4">
                    <strong>Analytics Cookies (opt-in):</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Google Analytics (_ga, _gid):</strong> Voor het meten van website verkeer en gebruikersgedrag</li>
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
              <div className="border-t border-line py-8">
                <div className="mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">
                      4. Hoe gebruiken wij uw gegevens?
                    </h2>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="leading-relaxed">
                    We gebruiken de verzamelde informatie alleen voor:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Het verbeteren van de gebruikerservaring</li>
                    <li>Het beantwoorden van contactverzoeken</li>
                    <li>Admin functionaliteit voor trainers</li>
                  </ul>
                  <p className="leading-relaxed">
                    <strong>We verkopen, verhuren of delen uw gegevens
                      nooit met derden.</strong>
                  </p>
                </div>
              </div>

              {/* Rights */}
              <div className="border-t border-line py-8">
                <h2 className="mb-4 text-2xl font-bold">5. Uw rechten (AVG/GDPR)</h2>
                <div className="space-y-4">
                  <p className="leading-relaxed">Onder de AVG heeft u de volgende rechten:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      <strong>Recht op inzage:</strong> u mag vragen welke
                      gegevens we van u hebben
                    </li>
                    <li>
                      <strong>Recht op rectificatie:</strong> u mag vragen
                      om onjuiste gegevens te corrigeren
                    </li>
                    <li>
                      <strong>Recht op verwijdering:</strong> u mag vragen
                      om uw gegevens te verwijderen
                    </li>
                    <li>
                      <strong>Recht op dataportabiliteit:</strong> u mag
                      een kopie van uw gegevens opvragen
                    </li>
                    <li>
                      <strong>Recht van bezwaar:</strong> u mag bezwaar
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
              <div className="border-t border-line py-8">
                <h2 className="mb-4 text-2xl font-bold">6. Beveiliging</h2>
                <p className="leading-relaxed">
                  We nemen passende technische en organisatorische maatregelen om uw gegevens te
                  beschermen tegen verlies, misbruik of ongeautoriseerde toegang. Alle
                  verbindingen met onze website zijn versleuteld via HTTPS.
                </p>
              </div>

              {/* Third Parties */}
              <div className="border-t border-line py-8">
                <h2 className="mb-4 text-2xl font-bold">7. Externe diensten</h2>
                <div className="space-y-4">
                  <p className="leading-relaxed">
                    Onze website gebruikt de volgende externe diensten:
                  </p>
                  <ul className="list-disc list-inside space-y-3 ml-4">
                    <li>
                      <strong>Google Analytics:</strong> Voor het analyseren van
                      website verkeer en gebruikersgedrag. Data wordt geanonimiseerd en alleen verzameld
                      met uw toestemming. Privacybeleid:
                      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
                        className="link ml-1">
                        Google Privacy Policy
                      </a>
                    </li>
                    <li>
                      <strong>Supabase:</strong> Voor het opslaan van
                      publieke informatie over onze vechters en galerij foto's. Deze gegevens zijn
                      publiek toegankelijk en bevatten geen persoonlijke informatie van bezoekers.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact */}
              <div className="border-t border-line py-8">
                <div className="mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">8. Contact</h2>
                  </div>
                </div>
                <p className="mb-4 leading-relaxed">
                  Voor vragen over dit privacybeleid of het gebruik van uw gegevens, kunt u
                  contact met ons opnemen via:
                </p>
                <div className="bg-mat p-5">
                  <p className="mb-2 font-bold">BJJ Elite Squad</p>
                  <p>Email: {email}</p>
                </div>
              </div>

              {/* Changes */}
              <div className="border-t border-line py-8">
                <h2 className="mb-4 text-2xl font-bold">
                  9. Wijzigingen in dit beleid
                </h2>
                <p className="leading-relaxed">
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
