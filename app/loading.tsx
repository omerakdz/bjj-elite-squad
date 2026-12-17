import { Container } from "@/components/Shared/Container";

export default function Loading() {
    return (
        <Container className="pt-36 pb-20">
            <p role="status" className="text-lg">
                Laden...
            </p>
        </Container>
    );
}
