interface ProgramCardProps {
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    forWho: string;
    color: string;
    index: number;
}

export function ProgramCard({
    title,
    subtitle,
    description,
    features,
    forWho,
    color,
    index
}: ProgramCardProps) {
    const colorClasses = {
        blue: {
            gradient: "from-blue-600 to-blue-700",
            accent: "bg-blue-600/10 text-blue-400 border-blue-600/20",
            glow: "shadow-blue-600/20"
        },
        red: {
            gradient: "from-red-600 to-red-700",
            accent: "bg-red-600/10 text-red-400 border-red-600/20",
            glow: "shadow-red-600/20"
        },
        gold: {
            gradient: "from-yellow-600 to-yellow-700",
            accent: "bg-yellow-600/10 text-yellow-400 border-yellow-600/20",
            glow: "shadow-yellow-600/20"
        }
    };

    const colors = colorClasses[color as keyof typeof colorClasses];

    return (
        <div
            className={`group relative bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all duration-300 hover:shadow-xl ${colors.glow}`}
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Color Accent Bar */}
            <div className={`absolute top-0 left-0 right-0 h-2 rounded-t-2xl bg-gradient-to-r ${colors.gradient}`} />

            {/* Header */}
            <div className="mb-6 mt-2">
                <h3 className="text-3xl font-bold text-white mb-2">{title}</h3>
                <p className="text-lg text-gray-400">{subtitle}</p>
            </div>

            {/* Description */}
            <p className="text-gray-300 leading-relaxed mb-8">{description}</p>

            {/* Features */}
            <div className="mb-8">
                <h4 className="text-white font-semibold mb-4">Wat je leert:</h4>
                <ul className="space-y-3">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                            <div className={`mt-1.5 w-1.5 h-1.5 rounded-full mr-3 flex-shrink-0 ${colors.gradient} bg-gradient-to-r`} />
                            <span className="text-gray-300">{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* For Who */}
            <div className={`p-5 rounded-xl border ${colors.accent}`}>
                <p className="text-xs font-semibold mb-2 uppercase tracking-wide">Voor wie?</p>
                <p className="text-sm leading-relaxed">{forWho}</p>
            </div>
        </div>
    );
}
