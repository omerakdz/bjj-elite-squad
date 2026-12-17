import Link from "next/link";
import { MEMBERSHIP_PLANS } from "@/lib/constants";
import { Container } from "./Container";

const monthly = MEMBERSHIP_PLANS.find((plan) => plan.id === "monthly");

/** Closing call to action, shared by all pages. The whole band is the link. */
export function TrialBand() {
    return (
        <Link href="/contact" className="group-link block overflow-clip bg-belt outline-offset-[-8px]">
            <Container className="py-14 md:py-20">
                <h2 className="display squeeze text-[min(12.4vw,13.5rem)] whitespace-nowrap">
                    Eerste les gratis
                </h2>
                <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <p className="max-w-xl text-lg font-semibold md:text-xl">
                        Sportkleding en water zijn genoeg. Bevalt het, dan train je verder voor{" "}
                        {monthly?.price} {monthly?.period}.
                    </p>
                    <span className="btn shrink-0 self-start bg-black md:self-auto">
                        Plan je proefles
                    </span>
                </div>
            </Container>
        </Link>
    );
}
