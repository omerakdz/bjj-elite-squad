import Link from "next/link";
import { Container } from "@/components/Shared/Container";

const links = [
    { name: "Homepage", href: "/" },
    { name: "Schema", href: "/schedule" },
    { name: "Disciplines", href: "/programs" },
    { name: "Lidmaatschap", href: "/membership" },
    { name: "Contact", href: "/contact" },
];

export default function NotFound() {
    return (
        <Container className="pt-36 pb-20 md:pt-44">
            <h1 className="display charge-left text-[clamp(4rem,15vw,14rem)]">
                Buiten
                <br />
                de mat
            </h1>
            <p className="mt-6 text-lg">Deze pagina bestaat niet. Misschien zocht je:</p>
            <ul className="mt-8 max-w-md border-t border-line">
                {links.map((link) => (
                    <li key={link.href} className="session border-b border-line">
                        <Link
                            href={link.href}
                            className="block py-3 font-bold transition-[padding] duration-300 hover:px-4"
                        >
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </Container>
    );
}
