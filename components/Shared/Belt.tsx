import { getBelt } from "@/lib/utils";

interface BeltProps {
    belt: string;
    className?: string;
}

/** Draws the rank as an actual belt: cloth in the belt colour with the rank bar near the end. */
export function Belt({ belt, className = "" }: BeltProps) {
    const { color, stripe, bar, label } = getBelt(belt);

    return (
        <div className={className}>
            <div
                aria-hidden="true"
                className="relative h-3 outline outline-white/30"
                style={{ backgroundColor: color }}
            >
                {stripe && (
                    <span
                        className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2"
                        style={{ backgroundColor: stripe }}
                    />
                )}
                <span
                    className="absolute inset-y-0 right-3 w-8"
                    style={{ backgroundColor: bar }}
                />
            </div>
            <p className="mt-2 text-sm font-semibold">{label}</p>
        </div>
    );
}
