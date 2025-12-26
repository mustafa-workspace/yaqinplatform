import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    badge?: string;
    className?: string;
    align?: "center" | "start" | "end";
}

export function PageHeader({
    title,
    subtitle,
    badge,
    className,
    align = "center"
}: PageHeaderProps) {
    return (
        <div className={cn(
            "w-full py-16 md:py-24 flex flex-col gap-6",
            align === "center" && "items-center text-center",
            align === "start" && "items-start text-start",
            align === "end" && "items-end text-end",
            className
        )}>
            {badge && (
                <span className="bg-[#ccfc7e] text-black px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                    {badge}
                </span>
            )}

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {title}
            </h1>

            {subtitle && (
                <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
