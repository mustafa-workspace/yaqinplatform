import { CourseCard } from "@/components/CourseCard";
import { ScrollArea } from "@/components/ui/scroll-area";

const courses = [
    {
        title: "Islamic Psychology Fundamentals",
        author: "Dr. Ahmed Malik",
        description: "An introduction to the intersection of modern psychology and Islamic theology, exploring the concept of the Fitrah.",
        rating: 4.8,
        reviews: 1240,
        price: 49.99,
        originalPrice: 89.99,
        image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=800&auto=format&fit=crop",
        tag: "Bestseller"
    },
    {
        title: "Mindfulness in Salah",
        author: "Sarah Jenkins",
        description: "Learn practical techniques to improve your Khushu (focus) and presence during daily prayers.",
        rating: 4.9,
        reviews: 856,
        price: 29.99,
        image: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=800&auto=format&fit=crop",
        tag: "Popular"
    },
    {
        title: "Overcoming Anxiety with Quran",
        author: "Sh. Michael Thomas",
        description: "A spiritual approach to managing anxiety using verses from the Quran and prophetic supplications.",
        rating: 4.7,
        reviews: 2100,
        price: 34.99,
        originalPrice: 49.99,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "The Art of Islamic Parenting",
        author: "Ustadha Fatima",
        description: "Nurturing the next generation with love, discipline, and faith-based values.",
        rating: 4.6,
        reviews: 540,
        price: 59.99,
        image: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Understanding the Names of Allah",
        author: "Dr. Bilal Philips",
        description: "Deepen your connection with the Creator by learning the meanings and benefits of His beautiful names.",
        rating: 4.9,
        reviews: 3200,
        price: 19.99,
        originalPrice: 39.99,
        image: "https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=800&auto=format&fit=crop",
        tag: "Trending"
    },
    {
        title: "Prophetic Nutrition & Health",
        author: "Hakim Archuletta",
        description: "Explore the Sunnah of eating and holistic health practices for a balanced lifestyle.",
        rating: 4.5,
        reviews: 320,
        price: 39.99,
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Marriage in Islam: A Guide",
        author: "Sh. Yasir Qadhi",
        description: "Comprehensive guide to rights, responsibilities, and building a harmonious marital relationship.",
        rating: 4.8,
        reviews: 1500,
        price: 69.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Financial Freedom & Barakah",
        author: "Joe Bradford",
        description: "Managing your wealth, investments, and debt in a halal and ethically conscious way.",
        rating: 4.7,
        reviews: 890,
        price: 54.99,
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop"
    }

];

export default function CoursesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Explore Courses</h2>
                <p className="text-muted-foreground mt-2">
                    Expand your knowledge and spiritual growth with our curated courses.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                {courses.map((course, index) => (
                    <CourseCard key={index} {...course} />
                ))}
            </div>
        </div>
    );
}
