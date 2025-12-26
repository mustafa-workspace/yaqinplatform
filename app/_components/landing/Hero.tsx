"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-background px-4 md:px-12">

            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Right Column: Content */}
                <div className=" mr-5 flex flex-col items-start text-right order-2 lg:order-1">
                    <h1 className="text-6xl md:text-6xl md:text-right text-center font-bold text-white leading-tight mb-6">
                        محتوى تعليمي
                        يساعدك أن تفهم
                        نفسك
                    </h1>
                    <h2 className="text-3xl md:text-5xl font-bold text-[#F59E0B] leading-tight mb-12  md:text-right text-center">
                        وتبني علاقتك بالله
                        بوعي ونقاء
                    </h2>

                    <Button
                        size="lg"
                        className="bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-background rounded-xl px-10 py-7  text-xl font-bold shadow-lg cursor-pointer lg:w-36 xl:w-36 md:w-36 w-full transition-transform hover:scale-105"
                    >
                        إبدء بالتعلم
                    </Button>
                </div>

                {/* Left Column: Image Collage */}
                <div className="relative w-full h-[500px] lg:h-[700px] order-1 lg:order-2 flex items-center justify-center">
                    <div className="relative w-full h-full">
                        <Image
                            src="/assets/imgs/hero/hero-image.svg"
                            alt="Hero Collage"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
