import Image from "next/image";

export function AboutStory() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid gap-12 md:grid-cols-2 items-center">
                <div>
                    <h2 className="mb-6 text-4xl font-bold">Ons Verhaal</h2>
                    <p className="leading-8 text-zinc-400">
                        Onze academy is opgericht met één duidelijke missie: een plek
                        creëren waar zowel beginners als ervaren sporters zich kunnen
                        ontwikkelen. Iedereen is welkom, ongeacht leeftijd, ervaring of
                        doelstelling.
                        <br />
                        <br />
                        Of je nu traint voor wedstrijden, zelfverdediging, een betere
                        conditie of gewoon omdat je de sport leuk vindt, je maakt deel uit
                        van een hechte en respectvolle gemeenschap waarin we elkaar elke
                        training helpen groeien.
                    </p>
                </div>

                <div className="relative flex justify-center">
                    <div className="relative w-full max-w-md">
                        <Image
                            src="/images/bjj-elite-squad-logo.jpg"
                            alt="BJJ Elite Squad - Brazilian Jiu-Jitsu academy logo Lier en Antwerpen"
                            width={500}
                            height={500}
                            className="rounded-2xl shadow-2xl shadow-red-900/20"
                            sizes="(max-width: 768px) 100vw, 500px"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
