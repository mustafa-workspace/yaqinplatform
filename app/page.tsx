import { Navbar } from "@/app/_components/landing/Navbar";
import { Hero } from "@/app/_components/landing/Hero";
import BestCourses from "@/app/_components/courses";
import { ArticlesSection } from "@/app/_components/articles";
import { Footer } from "@/app/_components/landing/Footer";
import Subtitle from "@/app/_components/subtitle";

export default function LandingPage() {
    return (
        <main className="min-h-screen bg-background font-sans" dir="rtl">
            <Navbar />
            <Hero />
            <Subtitle title="الدورات التدريبية" subtitle="افضل الدورات التدريبية المقترحة لك" />
            <BestCourses />
            <ArticlesSection />
            <Footer />
        </main>
    );
}
