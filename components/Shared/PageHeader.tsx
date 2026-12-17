import Image from "next/image";
import { BeltStrip } from "./BeltStrip";
import { Container } from "./Container";

interface PageHeaderProps {
    title: string;
    /** File name in /images/action */
    image: string;
    imagePosition?: string;
    children?: React.ReactNode;
}

/** Opening of every inner page: action photo that sinks into the black, title on top. */
export function PageHeader({ title, image, imagePosition = "50% 40%", children }: PageHeaderProps) {
    return (
        <>
            <header className="relative isolate flex min-h-[30rem] items-end overflow-clip md:min-h-[min(78vh,46rem)]">
                <div className="absolute top-20 right-0 bottom-0 -z-10 w-full md:w-4/5">
                    <Image
                        src={`/images/action/${image}.jpg`}
                        alt=""
                        fill
                        preload
                        sizes="(max-width: 768px) 150vw, 80vw"
                        className="take-hit object-cover"
                        style={{ objectPosition: imagePosition }}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,black_4%,rgb(0_0_0/0.55)_45%,rgb(0_0_0/0.35))] md:bg-[linear-gradient(to_right,black,transparent_55%),linear-gradient(to_top,black_2%,transparent_55%)]" />
                </div>
                <Container className="pt-32 pb-10 md:pb-14">
                    <h1 className="display charge-left text-[clamp(3rem,15vw,13rem)]">{title}</h1>
                    {children && <div className="mt-6 max-w-xl text-lg md:text-xl">{children}</div>}
                </Container>
            </header>
            <BeltStrip />
        </>
    );
}
