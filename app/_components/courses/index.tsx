import Image from "next/image";

const courses = [
    {
        id: crypto.randomUUID(),
        title: "دورة: إزالة التشوهات الفكرية المتراكمة عبر التربية",
        description: "برنامج يهدف إلى مساعدة المتعلم على فهم جذور تشوه التصورات عن الله، وكيف تتداخل التجارب النفسية مع الإيمان. تُقَدّم الدورة منهجًا عمليًا لإعادة بناء الوعي.",
        image: "/assets/imgs/courses/01.jfif",
        isFree: false,
    },
    {
        id: crypto.randomUUID(),
        title: "دورة: شفاء الجراح الداخلية وأثرها على الإيمان",
        description: "برنامج يهدف إلى مساعدة المتعلم على فهم جذور تشوه التصورات عن الله، وكيف تتداخل التجارب النفسية مع الإيمان. تُقَدّم الدورة منهجًا عمليًا لإعادة بناء الوعي.",
        image: "/assets/imgs/courses/02.jfif",
        isFree: false,
    },
    {
        id: crypto.randomUUID(),
        title: "دورة: فقه النفس وبناء الوعي الإيماني",
        description: "برنامج يهدف إلى مساعدة المتعلم على فهم جذور تشوه التصورات عن الله، وكيف تتداخل التجارب النفسية مع الإيمان. تُقَدّم الدورة منهجًا عمليًا لإعادة بناء الوعي.",
        image: "/assets/imgs/courses/03.jfif",
        isFree: true,
    },
    {
        id: crypto.randomUUID(),
        title: "دورة: قراءة نفسية معاصرة في فلسفات الإلحاد والعدمية",
        description: "برنامج يهدف إلى مساعدة المتعلم على فهم جذور تشوه التصورات عن الله، وكيف تتداخل التجارب النفسية مع الإيمان. تُقَدّم الدورة منهجًا عمليًا لإعادة بناء الوعي.",
        image: "/assets/imgs/courses/04.jfif",  
        isFree: false,
    },
    {
        id: crypto.randomUUID(),
        title: "تحرر من العادات المدمرة ورحلة التغيير الداخلي",
        description: "برنامج يهدف إلى مساعدة المتعلم على فهم جذور تشوه التصورات عن الله، وكيف تتداخل التجارب النفسية مع الإيمان. تُقَدّم الدورة منهجًا عمليًا لإعادة بناء الوعي.",
        image: "/assets/imgs/courses/05.jfif",
        isFree: false,
    },
];

export default function BestCourses() {
    return (
        <section className="py-12 container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {courses.map((course) => (
                    <div key={course.id} className="group relative h-[450px] w-full overflow-hidden rounded-2xl cursor-pointer shadow-lg">
                        <Image
                            src={course.image}
                            alt={course.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                        {/* Free Badge */}
                        {course.isFree && (
                            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/10 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                                مجانية
                            </div>
                        )}

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full">
                            <div className="transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                                <h3 className="text-lg font-bold text-white mb-3 leading-snug line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                                    {course.title}
                                </h3>
                                <p className="text-gray-300 text-xs leading-relaxed line-clamp-3 opacity-90 group-hover:text-white transition-colors duration-300">
                                    {course.description}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
