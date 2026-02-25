"use client";

import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { SITE_CONFIG } from "@/lib/constants";
import { FileText, AlertCircle, UserCheck, CreditCard, Ban, Scale } from "lucide-react";

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black">
            <Section className="pt-32 pb-20">
                <Container>
                    <div className="max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600/20 rounded-full mb-6">
                                <FileText className="h-10 w-10 text-red-500" />
                            </div>
                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                                Algemene Voorwaarden
                            </h1>
                            <p className="text-gray-400 text-lg">
                                Laatst bijgewerkt: {new Date().toLocaleDateString("nl-NL")}
                            </p>
                        </div>

                        {/* Content */}
                        <div className="space-y-12">
                            {/* Introduction */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">1. Introductie</h2>
                                <p className="text-gray-400 leading-relaxed">
                                    Welkom bij BJJ Elite Squad. Door gebruik te maken van onze diensten en
                                    faciliteiten, gaat u akkoord met deze algemene voorwaarden. Lees deze voorwaarden
                                    zorgvuldig door voordat u zich aanmeldt voor trainingen of lidmaatschappen.
                                </p>
                            </div>

                            {/* Membership */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center shrink-0">
                                        <UserCheck className="h-6 w-6 text-red-500" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2">2. Lidmaatschap</h2>
                                    </div>
                                </div>
                                <div className="space-y-4 text-gray-400">
                                    <p className="leading-relaxed">
                                        <strong className="text-white">2.1 Aanmelding:</strong> U kunt zich aanmelden
                                        voor een lidmaatschap via onze website of ter plaatse. U dient het
                                        inschrijfformulier volledig en naar waarheid in te vullen.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">2.2 Leeftijd:</strong> Voor deelname aan
                                        trainingen voor volwassenen dient u minimaal 16 jaar oud te zijn. Voor
                                        kindertrainingen hanteren wij vanaf 4 jaar. Deelname van minderjarigen vereist
                                        schriftelijke toestemming van een ouder of voogd.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">2.3 Medische geschiktheid:</strong> U bent zelf
                                        verantwoordelijk voor het inschatten van uw medische geschiktheid voor het
                                        beoefenen van Brazilian Jiu-Jitsu. Bij twijfel adviseren wij u om eerst een
                                        arts te raadplegen.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">2.4 Proefles:</strong> Nieuwe leden kunnen een
                                        gratis proefles volgen voordat zij zich definitief inschrijven.
                                    </p>
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center shrink-0">
                                        <CreditCard className="h-6 w-6 text-red-500" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2">3. Betaling</h2>
                                    </div>
                                </div>
                                <div className="space-y-4 text-gray-400">
                                    <p className="leading-relaxed">
                                        <strong className="text-white">3.1 Contributie:</strong> De contributie dient
                                        maandelijks vooraf te worden betaald via automatische incasso of bankoverschrijving.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">3.2 Tarieven:</strong> De actuele tarieven zijn
                                        te vinden op onze website onder het tabblad "Lidmaatschap". Wij behouden ons
                                        het recht voor om tarieven aan te passen met een opzegtermijn van één maand.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">3.3 Wanbetaling:</strong> Bij niet-tijdige
                                        betaling wordt de toegang tot trainingen opgeschort totdat het openstaande
                                        bedrag is voldaan. Bij voortdurende wanbetaling behouden wij ons het recht voor
                                        om het lidmaatschap te beëindigen.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">3.4 Geen restitutie:</strong> Reeds betaalde
                                        contributies worden niet gerestitueerd, behalve in geval van langdurige sluiting
                                        van de accommodatie door BJJ Elite Squad.
                                    </p>
                                </div>
                            </div>

                            {/* Cancellation */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center shrink-0">
                                        <Ban className="h-6 w-6 text-red-500" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2">4. Opzegging</h2>
                                    </div>
                                </div>
                                <div className="space-y-4 text-gray-400">
                                    <p className="leading-relaxed">
                                        <strong className="text-white">4.1 Opzegtermijn:</strong> Het lidmaatschap kan
                                        worden opgezegd met een opzegtermijn van één maand. Opzegging dient schriftelijk
                                        (per e-mail) te gebeuren.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">4.2 Minimale looptijd:</strong> Voor bepaalde
                                        lidmaatschappen kan een minimale contractduur gelden. Deze wordt bij aanmelding
                                        duidelijk gecommuniceerd.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">4.3 Tijdelijke pauzering:</strong> Het is mogelijk
                                        om het lidmaatschap tijdelijk te pauzeren (maximaal 2 maanden per jaar) zonder
                                        opzegging. Meld dit tijdig aan bij de administratie.
                                    </p>
                                </div>
                            </div>

                            {/* Rules & Conduct */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center shrink-0">
                                        <AlertCircle className="h-6 w-6 text-red-500" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2">5. Gedragsregels</h2>
                                    </div>
                                </div>
                                <div className="space-y-4 text-gray-400">
                                    <p className="leading-relaxed">
                                        <strong className="text-white">5.1 Respectvol gedrag:</strong> Van alle leden
                                        wordt verwacht dat zij zich respectvol gedragen tegenover instructeurs, andere
                                        leden en de accommodatie.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">5.2 Hygiëne:</strong> Het dragen van schone
                                        kleding en het onderhouden van een goede persoonlijke hygiëne zijn verplicht.
                                        Nagels dienen kort geknipt te zijn.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">5.3 Veiligheid:</strong> U bent verplicht de
                                        instructies van de trainers op te volgen. Oefeningen mogen alleen worden
                                        uitgevoerd onder begeleiding.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">5.4 Mat etiquette:</strong> Op de mat gelden
                                        specifieke etiquette regels die u dient te respecteren (zoals het groeten bij
                                        betreden/verlaten van de mat).
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">5.5 Overtreding:</strong> Bij ernstige overtreding
                                        van de gedragsregels behouden wij ons het recht voor om het lidmaatschap met
                                        onmiddellijke ingang te beëindigen zonder restitutie.
                                    </p>
                                </div>
                            </div>

                            {/* Liability */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center shrink-0">
                                        <Scale className="h-6 w-6 text-red-500" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2">6. Aansprakelijkheid</h2>
                                    </div>
                                </div>
                                <div className="space-y-4 text-gray-400">
                                    <p className="leading-relaxed">
                                        <strong className="text-white">6.1 Eigen risico:</strong> Deelname aan
                                        trainingen en activiteiten is voor eigen risico. BJJ Elite Squad is niet
                                        aansprakelijk voor persoonlijk letsel, tenzij dit het directe gevolg is van
                                        opzet of grove schuld van BJJ Elite Squad.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">6.2 Verzekering:</strong> Wij adviseren alle
                                        leden om een eigen sportblessure- en/of ongevallenverzekering af te sluiten.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">6.3 Eigendommen:</strong> BJJ Elite Squad is niet
                                        aansprakelijk voor verlies, diefstal of beschadiging van persoonlijke
                                        eigendommen. Waardevolle spullen kunnen worden opgeborgen in kluisjes (indien
                                        beschikbaar).
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">6.4 Schade:</strong> Leden zijn aansprakelijk
                                        voor schade die zij (opzettelijk of door nalatigheid) toebrengen aan de
                                        accommodatie of materialen van BJJ Elite Squad.
                                    </p>
                                </div>
                            </div>

                            {/* Privacy */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">7. Privacy</h2>
                                <p className="text-gray-400 leading-relaxed">
                                    BJJ Elite Squad gaat zorgvuldig om met uw persoonlijke gegevens. Voor meer
                                    informatie over hoe wij uw gegevens verwerken, verwijzen wij u naar ons{" "}
                                    <a href="/privacy" className="text-red-500 hover:text-red-400 underline">
                                        privacybeleid
                                    </a>
                                    .
                                </p>
                            </div>

                            {/* Photos/Videos */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">
                                    8. Foto's en Videobeelden
                                </h2>
                                <div className="space-y-4 text-gray-400">
                                    <p className="leading-relaxed">
                                        <strong className="text-white">8.1 Publicatie:</strong> BJJ Elite Squad kan tijdens
                                        trainingen en evenementen foto's en video's maken voor promotionele doeleinden
                                        (website, social media). Door lid te worden geeft u toestemming voor het
                                        gebruik van deze beelden.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">8.2 Bezwaar:</strong> Indien u bezwaar heeft
                                        tegen het publiceren van foto's of video's waarop u staat, kunt u dit
                                        schriftelijk kenbaar maken. Wij zullen de beelden dan verwijderen of niet
                                        publiceren.
                                    </p>
                                </div>
                            </div>

                            {/* Changes */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">
                                    9. Wijzigingen in Voorwaarden
                                </h2>
                                <p className="text-gray-400 leading-relaxed">
                                    BJJ Elite Squad behoudt zich het recht voor om deze algemene voorwaarden te
                                    wijzigen. Wijzigingen worden minimaal één maand van tevoren aangekondigd via
                                    e-mail en/of publicatie op de website. Door na deze termijn trainingen te blijven
                                    volgen, gaat u akkoord met de gewijzigde voorwaarden.
                                </p>
                            </div>

                            {/* Training Schedule */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">10. Trainingsschema</h2>
                                <div className="space-y-4 text-gray-400">
                                    <p className="leading-relaxed">
                                        <strong className="text-white">10.1 Schema wijzigingen:</strong> BJJ Elite Squad
                                        kan het trainingsschema wijzigen. Wijzigingen worden tijdig gecommuniceerd via
                                        e-mail en de website.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">10.2 Feestdagen:</strong> Tijdens officiële
                                        feestdagen en schoolvakanties kunnen trainingen worden aangepast of komen te
                                        vervallen. Dit wordt van tevoren aangekondigd.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong className="text-white">10.3 Vervangende trainingen:</strong> Bij
                                        uitval van trainingen door ziekte van de instructeur of andere onvoorziene
                                        omstandigheden, zal er waar mogelijk een vervangende training worden
                                        georganiseerd.
                                    </p>
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">11. Contact en Klachten</h2>
                                <p className="text-gray-400 leading-relaxed mb-4">
                                    Voor vragen over deze algemene voorwaarden of voor het indienen van een klacht,
                                    kunt u contact met ons opnemen via:
                                </p>
                                <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4">
                                    <p className="text-white font-semibold mb-2">BJJ Elite Squad</p>
                                    <p className="text-gray-400">Email: {SITE_CONFIG.contact.email}</p>
                                </div>
                            </div>

                            {/* Applicable Law */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">12. Toepasselijk Recht</h2>
                                <p className="text-gray-400 leading-relaxed">
                                    Op deze algemene voorwaarden is Nederlands recht van toepassing. Geschillen
                                    worden bij voorkeur in onderling overleg opgelost. Is dit niet mogelijk, dan is
                                    de bevoegde rechter in Nederland bevoegd kennis te nemen van het geschil.
                                </p>
                            </div>

                            {/* Acceptance */}
                            <div className="bg-red-600/10 border border-red-600/20 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-4">
                                    Acceptatie van de Voorwaarden
                                </h2>
                                <p className="text-gray-300 leading-relaxed">
                                    Door lid te worden van BJJ Elite Squad en/of door gebruik te maken van onze
                                    diensten, verklaart u kennis te hebben genomen van deze algemene voorwaarden en
                                    deze integraal te accepteren.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
