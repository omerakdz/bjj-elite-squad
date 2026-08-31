"use client";

import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { useContactForm } from "@/hooks/useContactForm";

export default function ContactPage() {
    const {
        formData,
        isSubmitting,
        submitStatus,
        handleChange,
        handleSubmit,
        resetStatus,
    } = useContactForm();

    return (
        <div className="pt-20">
            <ContactHero />

            <Section className="bg-zinc-950">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <ContactForm
                            formData={formData}
                            isSubmitting={isSubmitting}
                            submitStatus={submitStatus}
                            onSubmit={handleSubmit}
                            onChange={handleChange}
                            onResetStatus={resetStatus}
                        />
                        <ContactInfo />
                    </div>
                </Container>
            </Section>
        </div>
    );
}

