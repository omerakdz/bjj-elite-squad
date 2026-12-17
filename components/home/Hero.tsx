import Image from "next/image";
import Link from "next/link";
import { Container } from "../Shared/Container";
import { NextTraining } from "./NextTraining";

export function Hero() {
    return (
        <section className="relative isolate flex min-h-svh flex-col justify-end overflow-clip">
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/images/action/worp.jpg"
                    alt="Hoofdcoach Khamzat tilt een tegenstander op tijdens de training"
                    fill
                    preload
                    sizes="(max-width: 768px) 180vw, 100vw"
                    className="take-hit object-cover object-[47%_30%] md:object-[50%_25%]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,black_3%,rgb(0_0_0/0.72)_40%,rgb(0_0_0/0.35)_75%,transparent)] md:bg-[linear-gradient(to_top,black_3%,rgb(0_0_0/0.72)_34%,transparent_78%)]" />
            </div>

            <Container className="pt-28 pb-10 md:pb-12">
                <h1 className="display text-[clamp(3.5rem,18.5vw,7rem)] md:text-[min(13.6vw,30vh)]">
                    <span className="charge-left block">Vechten leer</span>
                    <span className="charge-right block">je op de mat</span>
                </h1>
                <div className="mt-7 grid gap-8 md:mt-9 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                        <p className="max-w-2xl text-lg font-medium md:text-xl">
                            Brazilian Jiu-Jitsu, wrestling, boxing en MMA in Mortsel. Van je
                            eerste training tot je eerste wedstrijd.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <Link href="/contact" className="btn btn-red">
                                Plan je gratis proefles
                            </Link>
                            <Link href="/schedule" className="link">
                                Bekijk het schema
                            </Link>
                        </div>
                    </div>
                    <NextTraining />
                </div>
            </Container>
        </section>
    );
}
