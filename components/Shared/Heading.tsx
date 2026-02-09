interface HeadingProps {
    title: string;
    subtitle?: string;
    centered?: boolean;
    className?: string;
}

export function Heading({ title, subtitle, centered = false, className = "" }: HeadingProps) {
    return (
        <div className={`${centered ? "text-center" : ""} ${className}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {title}
            </h2>
            {subtitle && (
                <p className={`text-xl text-gray-400 max-w-2xl ${centered ? 'mx-auto' : ''}`}>
                    {subtitle}
                </p>
            )}
        </div>
    );
}
