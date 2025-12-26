import { BookOpen, Flower2, PlayCircle, Clock, Star, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function CourseGrid() {
    return (
        <div className="space-y-8 pb-10">
            {/* Section A: Continue Your Journey */}
            <section>
                <h2 className="text-xl font-bold text-gray-900 dark:text-foreground mb-6">Continue Your Journey</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1 */}
                    <div className="bg-white dark:bg-card p-6 rounded-3xl border border-gray-100 dark:border-border shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <BookOpen size={24} />
                            </div>
                            <div className="px-3 py-1 rounded-full bg-gray-50 dark:bg-accent text-xs font-medium text-gray-500 dark:text-muted-foreground">
                                Day 18/30
                            </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 dark:text-card-foreground mb-1">Anxiety & The Psalms</h3>
                        <p className="text-xs text-gray-500 dark:text-muted-foreground mb-6 uppercase tracking-wider font-semibold">Scripture Study</p>

                        <div className="relative h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-4">
                            <div className="absolute top-0 left-0 h-full w-[60%] bg-primary rounded-full" />
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-muted-foreground">
                            <span>18/30 Lessons</span>
                            <span className="flex items-center gap-1"><Clock size={12} /> 15 mins left</span>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white dark:bg-card p-6 rounded-3xl border border-gray-100 dark:border-border shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
                                <Flower2 size={24} />
                            </div>
                            <div className="px-3 py-1 rounded-full bg-gray-50 dark:bg-accent text-xs font-medium text-gray-500 dark:text-muted-foreground">
                                Session 4
                            </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 dark:text-card-foreground mb-1">Mindfulness Meditation</h3>
                        <p className="text-xs text-gray-500 dark:text-muted-foreground mb-6 uppercase tracking-wider font-semibold">Practice</p>

                        <div className="relative h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-4">
                            <div className="absolute top-0 left-0 h-full w-[30%] bg-amber-500 rounded-full" />
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-muted-foreground">
                            <span>30% Complete</span>
                            <span className="flex items-center gap-1"><Clock size={12} /> 10 mins</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section B: Recommended Guidance */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Recommended Guidance</h2>
                    <button className="text-sm text-primary font-semibold hover:underline">View All</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Content 1 */}
                    <div className="bg-white dark:bg-card p-4 rounded-3xl border border-gray-100 dark:border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                        <div className="relative aspect-video rounded-2xl bg-gray-900 overflow-hidden mb-4 group">
                            <img
                                src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=2000&auto=format&fit=crop"
                                alt="Grief"
                                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white group-hover:text-primary transition-all">
                                    <PlayCircle size={24} fill="currentColor" className="opacity-100" />
                                </div>
                            </div>
                            <div className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-white text-[10px] font-bold rounded-lg uppercase tracking-wide">
                                New
                            </div>
                        </div>

                        <h3 className="font-bold text-gray-900 dark:text-card-foreground mb-1 line-clamp-1">Overcoming Grief with Grace</h3>
                        <p className="text-xs text-gray-500 dark:text-muted-foreground mb-3">Dr. Michael Thomas (Theologian)</p>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-amber-500">
                                <Star size={14} fill="currentColor" />
                                <span className="text-xs font-bold text-gray-900 dark:text-foreground">4.9</span>
                                <span className="text-xs text-gray-400">(128)</span>
                            </div>
                            <span className="text-sm font-bold text-gray-900 dark:text-foreground">$24.99</span>
                        </div>
                    </div>

                    {/* Content 2 */}
                    <div className="bg-white dark:bg-card p-4 rounded-3xl border border-gray-100 dark:border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                        <div className="relative aspect-video rounded-2xl bg-gray-900 overflow-hidden mb-4 group">
                            <img
                                src="https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2000&auto=format&fit=crop"
                                alt="CBT"
                                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white group-hover:text-teal-600 transition-all">
                                    <PlayCircle size={24} fill="currentColor" className="opacity-100" />
                                </div>
                            </div>
                        </div>

                        <h3 className="font-bold text-gray-900 dark:text-card-foreground mb-1 line-clamp-1">CBT Basics for Anxiety</h3>
                        <p className="text-xs text-gray-500 dark:text-muted-foreground mb-3">Sarah Jenkins (LCSW)</p>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-amber-500">
                                <Star size={14} fill="currentColor" />
                                <span className="text-xs font-bold text-gray-900 dark:text-foreground">4.8</span>
                                <span className="text-xs text-gray-400">(856)</span>
                            </div>
                            <span className="text-sm font-bold text-primary">Free</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
