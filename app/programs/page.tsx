import Link from "next/link";
import { PageHeader } from "@/components/Shared/PageHeader";
import { TrialBand } from "@/components/Shared/TrialBand";
import { DisciplineList } from "@/components/DisciplineList";

export default function ProgramsPage() {
    return (
        <>
            <PageHeader title="Disciplines" image="stand" imagePosition="50% 45%">
                <p>
                    Combineer alles of richt je op één discipline. Wanneer er getraind wordt,
                    zie je in het{" "}
                    <Link href="/schedule" className="link">
                        schema
                    </Link>
                    .
                </p>
            </PageHeader>
            <DisciplineList />
            <TrialBand />
        </>
    );
}
