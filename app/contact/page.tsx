"use client";

import { PageHeader } from "@/components/Shared/PageHeader";
import { Container } from "@/components/Shared/Container";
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
        <>
            <PageHeader title="Proefles" image="worp" imagePosition="50% 25%">
                <p>
                    Laat weten wat je wilt proberen, dan nemen we contact met je op. Andere
                    vragen mogen ook via dit formulier.
                </p>
            </PageHeader>
            <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <ContactForm
                        formData={formData}
                        isSubmitting={isSubmitting}
                        submitStatus={submitStatus}
                        onSubmit={handleSubmit}
                        onChange={handleChange}
                        onResetStatus={resetStatus}
                    />
                </div>
                <div className="lg:col-span-5">
                    <ContactInfo />
                </div>
            </Container>
        </>
    );
}
