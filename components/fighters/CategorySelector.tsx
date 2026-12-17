interface CategorySelectorProps {
    category: "kids" | "adults";
    onCategoryChange: (category: "kids" | "adults") => void;
}

const CATEGORIES = [
    { id: "adults", label: "16 jaar en ouder" },
    { id: "kids", label: "Jonger dan 16" },
] as const;

export function CategorySelector({ category, onCategoryChange }: CategorySelectorProps) {
    return (
        <div role="group" aria-label="Leeftijdsgroep" className="flex flex-wrap gap-2">
            {CATEGORIES.map(({ id, label }) => (
                <button
                    key={id}
                    onClick={() => onCategoryChange(id)}
                    aria-pressed={category === id}
                    className="min-h-12 cursor-pointer border border-white/40 px-5 font-bold transition-colors hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
