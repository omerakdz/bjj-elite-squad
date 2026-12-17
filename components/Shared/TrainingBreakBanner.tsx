import { Container } from "./Container";

export function TrainingBreakBanner() {
    return (
        <div className="bg-white text-black">
            <Container className="py-4">
                <p>
                    <strong>Zomervakantie:</strong> er gaan tijdelijk geen trainingen door.
                </p>
            </Container>
        </div>
    );
}
