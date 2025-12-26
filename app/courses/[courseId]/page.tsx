"use client";

import { useState } from "react";
import { PlayCircle, Lock, CheckCircle, Star, Heart, Share2, Clock, Globe, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

// Mock data for the course
const courseData = {
    title: "The Ultimate Guide to Usability Testing and UX Law",
    description: "In this comprehensive course, we'll delve into the fundamentals of usability testing and explore the critical principles of UX law. Whether you're a seasoned UX professional or just starting your journey, this course is designed to you with the essential skills and knowledge needed to excel in the field.",
    instructor: {
        name: "David Travis",
        role: "Instructor",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        bio: "I'm on a mission to create more user experience professionals. Perhaps you'd like a job in user experience. Or maybe you already work in the field but you've never had any formal training."
    },
    rating: 4.8,
    reviews: 1240,
    price: 49.99,
    lessons: [
        { title: "Introduction to Usability Testing", duration: "0:25", isCompleted: true, isLocked: false },
        { title: "Usability Testing: Goals and More", duration: "5:11", isCompleted: false, isLocked: false },
        { title: "Creating Usability Testing Scenarios", duration: "7:53", isCompleted: false, isLocked: true },
        { title: "Analyzing Usability Test Results", duration: "6:34", isCompleted: false, isLocked: true },
        { title: "Remote Design and Usability Testing", duration: "2:56", isCompleted: false, isLocked: true },
        { title: "Introduction to UX Law", duration: "1:20", isCompleted: false, isLocked: true },
        { title: "Privacy Laws and User Data Protection", duration: "3:54", isCompleted: false, isLocked: true },
        { title: "Accessibility Standards and Guidelines", duration: "6:21", isCompleted: false, isLocked: true },
        { title: "Usability Testing and Legal Compliance", duration: "3:11", isCompleted: false, isLocked: true },
        { title: "Designing Ethical User Experiences", duration: "3:42", isCompleted: false, isLocked: true },
    ]
};

export default function CourseDetailPage() {
    const [activeLesson, setActiveLesson] = useState(0);

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            {/* Breadcrumb (Mock) */}
            <div className="text-sm text-muted-foreground mb-4">
                Courses &gt; Design &gt; <span className="text-foreground font-medium">{courseData.title}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Video & Details */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Video Player Area */}
                    <div className="aspect-video bg-black rounded-2xl overflow-hidden relative group">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
                            alt="Course Preview"
                            className="w-full h-full object-cover opacity-60"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <button className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-teal-600 transition-all transform hover:scale-110">
                                <PlayCircle size={40} fill="currentColor" />
                            </button>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                            <div className="flex items-center gap-4">
                                <button className="hover:text-teal-400"><PlayCircle size={24} /></button>
                                <div className="h-1 w-32 bg-white/30 rounded-full overflow-hidden">
                                    <div className="h-full w-1/3 bg-teal-500" />
                                </div>
                                <span className="text-xs font-medium">0:25 / 12:40</span>
                            </div>
                        </div>
                    </div>

                    {/* Course Info */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-200">Advance</Badge>
                            <Badge variant="outline">Live Class</Badge>
                            <Badge variant="outline">In Class</Badge>
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{courseData.title}</h1>

                        <p className="text-muted-foreground leading-relaxed mb-6">
                            {courseData.description}
                        </p>

                        <div className="flex items-center gap-4 mb-8">
                            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 rounded-xl">
                                Enroll Now
                            </Button>
                            <Button variant="outline" size="lg" className="rounded-xl gap-2">
                                <Heart size={18} /> Add to Favorites
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full">
                                <Share2 size={18} />
                            </Button>
                        </div>

                        {/* Instructor */}
                        <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl flex items-start gap-4">
                            <Avatar className="w-16 h-16 border-2 border-white shadow-sm">
                                <AvatarImage src={courseData.instructor.image} />
                                <AvatarFallback>DT</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-bold text-lg">{courseData.instructor.name}</h3>
                                    <Badge variant="secondary" className="text-xs">{courseData.instructor.role}</Badge>
                                </div>
                                <div className="flex items-center gap-1 text-amber-500 mb-2">
                                    <Star size={14} fill="currentColor" />
                                    <Star size={14} fill="currentColor" />
                                    <Star size={14} fill="currentColor" />
                                    <Star size={14} fill="currentColor" />
                                    <Star size={14} fill="currentColor" />
                                    <span className="text-xs text-muted-foreground ml-1">(4.8 Instructor Rating)</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {courseData.instructor.bio}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Curriculum */}
                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-card border border-gray-100 dark:border-border rounded-2xl shadow-sm sticky top-24 overflow-hidden flex flex-col h-[calc(100vh-8rem)]">
                        <div className="p-4 border-b border-gray-100 dark:border-border">
                            <Tabs defaultValue="curriculum" className="w-full">
                                <TabsList className="w-full grid grid-cols-3">
                                    <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                                    <TabsTrigger value="resources">Resources</TabsTrigger>
                                    <TabsTrigger value="support">Support</TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>

                        <ScrollArea className="flex-1">
                            <div className="divide-y divide-gray-50 dark:divide-gray-800">
                                {courseData.lessons.map((lesson, index) => (
                                    <button
                                        key={index}
                                        onClick={() => !lesson.isLocked && setActiveLesson(index)}
                                        className={`w-full p-4 flex items-start gap-3 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-900/50 ${activeLesson === index ? 'bg-purple-50 dark:bg-purple-900/10 border-l-4 border-purple-600' : ''}`}
                                    >
                                        <div className={`mt-1 ${activeLesson === index ? 'text-purple-600' : 'text-gray-400'}`}>
                                            {lesson.isCompleted ? (
                                                <CheckCircle size={18} className="text-teal-500" />
                                            ) : lesson.isLocked ? (
                                                <Lock size={18} />
                                            ) : (
                                                <PlayCircle size={18} />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className={`text-sm font-medium mb-1 ${activeLesson === index ? 'text-purple-700 dark:text-purple-300' : 'text-gray-700 dark:text-gray-300'}`}>
                                                {lesson.title}
                                            </h4>
                                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Clock size={12} /> {lesson.duration}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </ScrollArea>

                        <div className="p-4 border-t border-gray-100 dark:border-border bg-gray-50 dark:bg-gray-900/30">
                            <div className="flex items-center justify-between text-sm font-medium mb-2">
                                <span>Course Progress</span>
                                <span>10%</span>
                            </div>
                            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div className="h-full w-[10%] bg-teal-500 rounded-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
