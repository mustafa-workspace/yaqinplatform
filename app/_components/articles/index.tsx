import Image from "next/image";
import Link from "next/link";

const featuredArticles = [
    {
        id: 1,
        title: "حين يختلط الجرح بالصورة الإلهية",
        description: "يعالج هذا المقال كيف تتحول التجارب القاسية في الطفولة إلى تصورات مشوّهة عن الله. وكيف يعيد الإنسان انعكاس ألمه بدلاً من الإله الحق. يقدم المقال خطوات لإعادة بناء صورة سليمة لله في القلب.",
        author: "بقلم مصطفى جمال",
        date: "12-11-2025",
        image: "/assets/imgs/courses/06.jfif",
        isNew: true,
    },
    {
        id: 2,
        title: "النفس بين خوفٍ موروث وإيمانٍ واعٍ",
        description: "يعالج هذا المقال كيف تتحول التجارب القاسية في الطفولة إلى تصورات مشوّهة عن الله. وكيف يعيد الإنسان انعكاس ألمه بدلاً من الإله الحق. يقدم المقال خطوات لإعادة بناء صورة سليمة لله في القلب.",
        author: "بقلم مصطفى جمال",
        date: "12-11-2025",
        image: "/assets/imgs/courses/07.jfif",
        isNew: true,
    }
];

const recentArticles = [
    {
        id: 3,
        title: "حين يختلط الجرح بالصورة الإلهية",
        author: "بقلم مصطفى جمال",
        date: "12-11-2025",
        image: "/assets/imgs/courses/01.jfif",
    },
    {
        id: 4,
        title: "لماذا يتوه الإنسان المعاصر؟ قراءة في فقدان المعنى",
        author: "بقلم مصطفى جمال",
        date: "12-11-2025",
        image: "/assets/imgs/courses/02.jfif",
    },
    {
        id: 5,
        title: "التدين المشوَّه... حين يتحول الإيمان إلى قيد",
        author: "بقلم مصطفى جمال",
        date: "12-11-2025",
        image: "/assets/imgs/courses/03.jfif",
    },
    {
        id: 6,
        title: "كيف تشوّه الثقافة المحيطة علاقتنا بالله؟",
        author: "بقلم مصطفى جمال",
        date: "12-11-2025",
        image: "/assets/imgs/courses/04.jfif",
    }
];

export function ArticlesSection() {
    return (
        <section className="bg-[#1a1a1a] py-16 text-white dir-rtl">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-10 border-b border-gray-700 pb-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary">
                        إستقي الأن من كتاباتنا
                    </h2>
                    {/* Mobile view view all button could go here or bottom */}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">


                    {/* Right Column: Recent Articles List */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        {recentArticles.map((article) => (
                            <div key={article.id} className="flex gap-4 items-center group cursor-pointer">
                                <div className="relative w-24 h-16 shrink-0 overflow-hidden rounded-lg">
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                                        <span>{article.date}</span>
                                        <span>•</span>
                                        <span>{article.author}</span>
                                    </div>
                                    <h4 className="font-bold text-sm leading-snug group-hover:text-secondary transition-colors line-clamp-2">
                                        {article.title}
                                    </h4>
                                </div>
                            </div>
                        ))}

                        <button className="mt-4 bg-secondary hover:bg-secondary/90 text-white font-bold py-3 px-6 rounded-lg w-full transition-colors text-lg">
                            <Link href="/articles">
                                <span>تصفح جميع مقالاتنا</span>
                            </Link>
                        </button>
                    </div>

                    {/* Middle Column: Featured Article 1 */}
                    <div className="lg:col-span-4">
                        <FeaturedCard article={featuredArticles[1]} />
                    </div>

                    {/* Left Column: Featured Article 2 */}
                    <div className="lg:col-span-4">
                        <FeaturedCard article={featuredArticles[0]} />
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeaturedCard({ article }: { article: any }) {
    return (
        <div className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden group cursor-pointer">
            <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

            {/* New Badge */}
            {article.isNew && (
                <div className="absolute top-6 right-6 bg-[#Cca876] text-black text-xs font-bold px-3 py-1 rounded shadow-sm z-10">
                    جديد
                </div>
            )}

            {/* Content */}
            <div className="absolute bottom-0 p-6 w-full">
                <div className="flex justify-between items-center text-xs text-gray-400 mb-2">
                    <span>{article.author}</span>
                    <span>{article.date}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 leading-tight group-hover:text-secondary transition-colors">
                    {article.title}
                </h3>
                <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed opacity-90">
                    {article.description}
                </p>
            </div>
        </div>
    )
}
