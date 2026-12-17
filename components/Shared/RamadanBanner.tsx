"use client";

import { useToday } from "@/hooks/useNow";
import { isRamadan } from "@/lib/utils";
import { Container } from "./Container";

export function RamadanBanner() {
    const today = useToday();

    if (today === null || !isRamadan()) {
        return null;
    }

    return (
        <div className="bg-white text-black">
            <Container className="py-4">
                <p>
                    <strong>Ramadanschema:</strong> tijdens de ramadan gaan de trainingen in
                    Mortsel (Krijgsbaan 118) door.
                </p>
            </Container>
        </div>
    );
}
