interface CategorySelectorProps {
    category: "kids" | "adults";
    onCategoryChange: (category: "kids" | "adults") => void;
}

export function CategorySelector({
    category,
    onCategoryChange,
}: CategorySelectorProps) {
    return (
        <div className="flex justify-center mb-8 md:mb-12">
            <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                <button
                    onClick={() => onCategoryChange("adults")}
                    className={`px-4 md:px-8 py-2 md:py-3 rounded-lg text-sm md:text-base font-semibold transition-all duration-200 ${category === "adults"
                        ? "bg-red-600 text-white shadow-lg"
                        : "text-gray-400 hover:text-white"
                        }`}
                >
                    Volwassenen (16+)
                </button>
                <button
                    onClick={() => onCategoryChange("kids")}
                    className={`px-4 md:px-8 py-2 md:py-3 rounded-lg text-sm md:text-base font-semibold transition-all duration-200 ${category === "kids"
                        ? "bg-red-600 text-white shadow-lg"
                        : "text-gray-400 hover:text-white"
                        }`}
                >
                    Kids (16-)
                </button>
            </div>
        </div>
    );
}
