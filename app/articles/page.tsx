import Image from "next/image";
import { Navbar } from "@/app/_components/landing/Navbar";
import { Footer } from "@/app/_components/landing/Footer";
import { PageHeader } from "@/app/_components/public/PageHeader";

const articles = [
    {
        id: 1,
        title: "Mastering CSS Grid Layouts: A Comprehensive Guide",
        description: "Learn the ins and outs of CSS grid layouts for seamless website design.",
        image: "/assets/imgs/courses/01.jfif",
        badge: "Updates"
    },
    {
        id: 2,
        title: "The Art of Website Typography: Best Practices and Tips",
        description: "Discover the power of typography in web design for captivating user experiences.",
        image: "/assets/imgs/courses/02.jfif",
        badge: "Updates"
    },
    {
        id: 3,
        title: "Optimizing Website Performance for Lightning-Fast Loading Times",
        description: "Unlock the secrets to optimize your website's performance for exceptional speed.",
        image: "/assets/imgs/courses/03.jfif",
        badge: "Updates"
    },
    {
        id: 4,
        title: "The Role of Color in Web Design: Impact and Emotion",
        description: "Explore how color influences user perception and emotion in web design.",
        image: "/assets/imgs/courses/04.jfif",
        badge: "Updates"
    },
    {
        id: 5,
        title: "UX/UI Design: Creating Intuitive and Engaging User Experiences",
        description: "Learn the principles and techniques to craft remarkable UX/UI designs.",
        image: "/assets/imgs/courses/05.jfif",
        badge: "Updates"
    },
    {
        id: 6,
        title: "Responsive Web Design: Designing for All Devices",
        description: "Discover the essentials of responsive web design to ensure seamless cross-device experiences.",
        image: "/assets/imgs/courses/06.jfif",
        badge: "Updates"
    }
];

export default function Articles() {
    return (
        <main className="min-h-screen bg-[#111111] text-white font-sans" dir="rtl">
            <Navbar />
            <div className="container mx-auto px-4 pb-20">
                <PageHeader
                    title="احدث مقالاتنا"
                    subtitle="إبق على اطلاع دائم بجميع المقالات المنشورة في موقعنا  و التي ستساهم في تطوير مهاراتك في حياتك اليومية"
                    badge="Blog"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map((article) => (
                        <article key={article.id} className="bg-[#1a1a1a] rounded-2xl overflow-hidden group cursor-pointer hover:bg-[#222] transition-colors duration-300">
                            <div className="relative h-64 w-full">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-[#ccfc7e] text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                                    {article.badge}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3 leading-tight group-hover:text-[#ccfc7e] transition-colors">
                                    {article.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                                    {article.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    )
}