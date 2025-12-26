"use client";

import { MoreHorizontal, Flame, Book, Zap, Calendar as CalendarIcon, Info, Users } from "lucide-react";
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from "recharts";
import { cn } from "@/lib/utils";

const data = [
    { name: "Mon", value: 40 },
    { name: "Tue", value: 70 },
    { name: "Wed", value: 50 },
    { name: "Thu", value: 90 }, // Highlighted
    { name: "Fri", value: 60 },
    { name: "Sat", value: 80 },
    { name: "Sun", value: 45 },
];

export function WellnessSidebar() {
    return (
        <aside className="w-80 bg-white dark:bg-card border-l border-gray-100 dark:border-border h-full p-6 hidden xl:flex flex-col gap-8">
            {/* Profile Card */}
            <div className="bg-amber-50/50 dark:bg-amber-900/10 rounded-2xl p-4 border border-amber-100/50 dark:border-amber-900/20">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-white dark:border-background shadow-sm overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="User" className="w-full h-full" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-foreground">Sarah Jenkins</h3>
                            <p className="text-xs text-gray-500 dark:text-muted-foreground">Seeker • Member</p>
                        </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <MoreHorizontal size={20} />
                    </button>
                </div>

                <div className="flex items-center gap-2 bg-white dark:bg-card rounded-xl p-3 shadow-sm border border-amber-100 dark:border-amber-900/20">
                    <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
                        <Zap size={16} fill="currentColor" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 dark:text-muted-foreground font-medium">Spiritual Score</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-foreground">Heart Level 8</p>
                    </div>
                </div>
            </div>

            {/* Gamification Row */}
            <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col items-center p-3 bg-gray-50 dark:bg-accent rounded-2xl text-center">
                    <Flame className="text-orange-500 mb-1" size={20} />
                    <span className="text-lg font-bold text-gray-900 dark:text-foreground">12</span>
                    <span className="text-[10px] text-gray-500 dark:text-muted-foreground font-medium">Days Streak</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 dark:bg-accent rounded-2xl text-center">
                    <Book className="text-primary mb-1" size={20} />
                    <span className="text-lg font-bold text-gray-900 dark:text-foreground">5</span>
                    <span className="text-[10px] text-gray-500 dark:text-muted-foreground font-medium">Chapters</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 dark:bg-accent rounded-2xl text-center">
                    <Zap className="text-purple-500 mb-1" size={20} />
                    <span className="text-lg font-bold text-gray-900 dark:text-foreground">4h</span>
                    <span className="text-[10px] text-gray-500 dark:text-muted-foreground font-medium">Meditated</span>
                </div>
            </div>

            {/* Weekly Calendar */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 dark:text-foreground flex items-center gap-2">
                        Weekly Streak
                        <Info size={14} className="text-gray-400" />
                    </h3>
                    <button className="text-xs text-gray-500 dark:text-muted-foreground flex items-center gap-1 bg-gray-50 dark:bg-accent px-2 py-1 rounded-lg">
                        May 2024 <CalendarIcon size={12} />
                    </button>
                </div>

                <div className="flex justify-between">
                    {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                            <span className="text-xs text-gray-400 font-medium">{day}</span>
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors",
                                i === 3 // Mock current day
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                                    : i < 3
                                        ? "bg-primary/10 text-primary"
                                        : "bg-gray-50 dark:bg-accent text-gray-400"
                            )}>
                                {29 + i > 31 ? i - 2 : 29 + i}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white dark:bg-card border border-gray-100 dark:border-border rounded-2xl shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-500 flex items-center justify-center mb-3">
                        <Book size={18} />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-foreground">2</div>
                    <div className="text-xs text-gray-500 dark:text-muted-foreground">Journals Written</div>
                </div>
                <div className="p-4 bg-white dark:bg-card border border-gray-100 dark:border-border rounded-2xl shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center mb-3">
                        <Users size={18} />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-foreground">5</div>
                    <div className="text-xs text-gray-500 dark:text-muted-foreground">Prayers Sent</div>
                </div>
            </div>

            {/* Chart */}
            <div className="flex-1 min-h-[200px]">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 dark:text-foreground flex items-center gap-2">
                        Mood Balance
                        <Info size={14} className="text-gray-400" />
                    </h3>
                </div>

                <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 10, fill: '#9CA3AF' }}
                                dy={10}
                            />
                            <Bar dataKey="value" radius={[4, 4, 4, 4]} barSize={8}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 3 ? 'var(--primary)' : '#E5E7EB'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </aside>
    );
}
