interface FormStatusMessageProps {
    status: "success" | "error";
    onClose: () => void;
}

const MESSAGES = {
    success: {
        title: "Je bericht is verstuurd",
        text: "Je krijgt een bevestiging per mail en we nemen zo snel mogelijk contact op.",
        className: "border-[#35b560]",
    },
    error: {
        title: "Versturen is niet gelukt",
        text: "Probeer het opnieuw, of stuur ons een mail of een bericht op Instagram.",
        className: "border-belt",
    },
};

export function FormStatusMessage({ status, onClose }: FormStatusMessageProps) {
    const message = MESSAGES[status];

    return (
        <div
            role={status === "error" ? "alert" : "status"}
            className={`mb-8 flex items-start justify-between gap-6 border-2 bg-mat p-5 ${message.className}`}
        >
            <div>
                <p className="font-bold">{message.title}</p>
                <p className="mt-1">{message.text}</p>
            </div>
            <button type="button" onClick={onClose} className="cursor-pointer font-semibold underline">
                Sluiten
            </button>
        </div>
    );
}
