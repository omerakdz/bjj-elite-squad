import { FormStatusMessage } from "./FormStatusMessage";
import type { ContactFormData } from "@/types";

interface ContactFormProps {
    formData: ContactFormData;
    isSubmitting: boolean;
    submitStatus: "idle" | "success" | "error";
    onSubmit: (e: React.FormEvent) => void;
    onChange: (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => void;
    onResetStatus: () => void;
}

export function ContactForm({
    formData,
    isSubmitting,
    submitStatus,
    onSubmit,
    onChange,
    onResetStatus,
}: ContactFormProps) {
    return (
        <div>
            {submitStatus !== "idle" && (
                <FormStatusMessage status={submitStatus} onClose={onResetStatus} />
            )}

            <form onSubmit={onSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="mb-2 block font-bold">
                        Naam
                    </label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={onChange}
                        required
                        className="field"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="mb-2 block font-bold">
                        E-mailadres
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={onChange}
                        required
                        className="field"
                    />
                </div>

                <div>
                    <label htmlFor="interest" className="mb-2 block font-bold">
                        Wat wil je proberen?
                    </label>
                    <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={onChange}
                        required
                        className="field"
                    >
                        <option value="gi">Gi Jiu-Jitsu</option>
                        <option value="nogi">No-Gi Jiu-Jitsu</option>
                        <option value="wrestling">Freestyle Wrestling</option>
                        <option value="all">Alle disciplines</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="message" className="mb-2 block font-bold">
                        Bericht <span className="font-normal text-steel">(niet verplicht)</span>
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={onChange}
                        rows={5}
                        className="field"
                    />
                </div>

                <button type="submit" disabled={isSubmitting} className="btn btn-red w-full sm:w-auto">
                    {isSubmitting ? "Bezig met versturen…" : "Verstuur"}
                </button>
            </form>
        </div>
    );
}
