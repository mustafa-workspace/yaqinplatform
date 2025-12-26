import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CourseCardProps {
    title: string;
    author: string;
    description: string;
    rating: number;
    reviews: number;
    price: number;
    originalPrice?: number;
    image: string;
    tag?: string;
    className?: string;
}

export function CourseCard({
    title,
    author,
    description,
    rating,
    reviews,
    price,
    originalPrice,
    image,
    tag,
    className,
}: CourseCardProps) {
    // Generate a slug from the title for demo purposes
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    return (
        <Link href={`/courses/${slug}`} className="block h-full group">
            <Card className={cn("overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full", className)}>
                <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {tag && (
                        <Badge className="absolute top-3 left-3 bg-purple-600 hover:bg-purple-700 text-white border-none">
                            {tag}
                        </Badge>
                    )}
                </div>

                <CardContent className="p-4 flex-1 flex flex-col gap-2">
                    <h3 className="font-bold text-lg leading-tight line-clamp-2 text-gray-900 dark:text-gray-100 group-hover:text-teal-600 transition-colors">
                        {title}
                    </h3>
                    <p className="text-sm text-teal-600 font-medium dark:text-teal-400">
                        {author}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-3 mb-2">
                        {description}
                    </p>

                    <div className="flex items-center gap-1 mt-auto">
                        <span className="font-bold text-amber-500 text-sm">{rating}</span>
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={12}
                                    className={cn(
                                        "fill-current",
                                        i < Math.floor(rating) ? "text-amber-500" : "text-gray-300"
                                    )}
                                />
                            ))}
                        </div>
                        <span className="text-xs text-muted-foreground">({reviews.toLocaleString()})</span>
                    </div>
                </CardContent>

                <CardFooter className="p-4 pt-0 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {price === 0 ? "Free" : `$${price.toFixed(2)}`}
                    </span>
                    {originalPrice && originalPrice > price && (
                        <span className="text-xs text-muted-foreground line-through">
                            ${originalPrice.toFixed(2)}
                        </span>
                    )}
                </CardFooter>
            </Card>
        </Link>
    );
}
