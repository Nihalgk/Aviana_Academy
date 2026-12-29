"use client";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@relume_io/relume-ui";
import React, { useEffect, useState } from "react";

const galleryItems = [
    { type: "image", src: "/images/Gallery/IMG-20251114-WA0011.jpg", alt: "Aviana Gallery Image 1" },
    { type: "image", src: "/images/Gallery/IMG-20251114-WA0017.jpg", alt: "Aviana Gallery Image 2" },
    { type: "image", src: "/images/Gallery/IMG-20251114-WA0021.jpg", alt: "Aviana Gallery Image 3" },
    { type: "image", src: "/images/Gallery/IMG-20251114-WA0026.jpg", alt: "Aviana Gallery Image 4" },
    { type: "image", src: "/images/Gallery/IMG-20251114-WA0029.jpg", alt: "Aviana Gallery Image 5" },
    { type: "image", src: "/images/Gallery/web1.jpg", alt: "Aviana Gallery Image 6" },
    { type: "image", src: "/images/Gallery/web2.jpg", alt: "Aviana Gallery Image 7" },
    { type: "image", src: "/images/Gallery/web3.jpg", alt: "Aviana Gallery Image 8" },
    { type: "image", src: "/images/Gallery/web4.jpg", alt: "Aviana Gallery Image 9" },
    { type: "image", src: "/images/Gallery/web5.jpg", alt: "Aviana Gallery Image 10" },
    { type: "image", src: "/images/Gallery/web6.jpg", alt: "Aviana Gallery Image 11" },
    { type: "image", src: "/images/Gallery/web8.jpeg", alt: "Aviana Gallery Image 12" },
    { type: "image", src: "/images/Gallery/web9.jpeg", alt: "Aviana Gallery Image 13" },
    { type: "image", src: "/images/Gallery/web10.jpeg", alt: "Aviana Gallery Image 14" },
    {
        type: "image",
        src: "/images/Gallery/WhatsApp Image 2026-12-24 at 12.32.10 PM.jpeg",
        alt: "Aviana Gallery Image 15",
        imgClassName: "object-cover object-[50%_22%]",
    },
    { type: "image", src: "/images/Gallery/WhatsApp Image 2026-12-24 at 12.32.25 PM.jpeg", alt: "Aviana Gallery Image 16" },
    { type: "image", src: "/images/Gallery/WhatsApp Image 2026-12-24 at 12.34.33 PM.jpeg", alt: "Aviana Gallery Image 17" },
    { type: "image", src: "/images/Gallery/WhatsApp Image 2026-12-24 at 12.35.21 PM.jpeg", alt: "Aviana Gallery Image 18" },
    { type: "video", src: "/images/Gallery/WhatsApp Video 2026-12-24 at 12.31.15 PM.mp4", alt: "Aviana Gallery Video 1" },
    { type: "video", src: "/images/Gallery/WhatsApp Video 2026-12-24 at 12.31.46 PM.mp4", alt: "Aviana Gallery Video 2" },
    { type: "video", src: "/images/Gallery/WhatsApp Video 2026-12-24 at 12.31.47 PM (1).mp4", alt: "Aviana Gallery Video 3" },
    { type: "video", src: "/images/Gallery/WhatsApp Video 2026-12-24 at 12.31.47 PM.mp4", alt: "Aviana Gallery Video 4" },
];

const useCarousel = (isPaused) => {
    const [api, setApi] = useState();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!api) {
            return;
        }
        setCurrent(api.selectedScrollSnap() + 1);
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    useEffect(() => {
        if (!api || isPaused) {
            return;
        }
        const interval = setInterval(() => {
            api.scrollNext();
        }, 3000);
        return () => clearInterval(interval);
    }, [api, isPaused]);

    const handleDotClick = (index) => () => {
        if (api) {
            api.scrollTo(index);
        }
    };

    const dotClassName = (index) => {
        return `mx-[3px] inline-block size-2 rounded-full ${current === index + 1 ? "bg-black" : "bg-neutral-light"
            }`;
    };

    return { api, setApi, current, handleDotClick, dotClassName };
};

export function Gallery26() {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const carouselState = useCarousel(isVideoPlaying);
    return (
        <section id="aviana" className="overflow-hidden py-8 md:py-12 lg:py-14">
            <div className="grid auto-cols-fr grid-cols-1 items-center gap-12 md:gap-16 lg:grid-cols-2 lg:gap-0">
                <div className="flex lg:justify-self-start">
                    <div className="mx-[5%] w-full max-w-md lg:mb-24 lg:ml-[10%] lg:mr-0">
                        <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
                            Our work
                        </h2>
                        <p className="md:text-md">
                            Filter by events, workshops, <br />
                            testimonials, and behind-the-scenes <br />
                            moments
                        </p>
                    </div>
                </div>
                <Carousel
                    setApi={carouselState.setApi}
                    opts={{ loop: true, align: "start" }}
                    className="overflow-hidden px-[5%] lg:-ml-24 lg:-translate-x-[8%] lg:px-0"
                >
                    <CarouselContent className="ml-0">
                        {galleryItems.map((item, index) => (
                            <CarouselItem
                                key={index}
                                className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-[45%]"
                            >
                                <div
                                    className={`aspect-[4/3] w-full overflow-hidden rounded-xl ${
                                        item.type === "video" ? "bg-black" : "bg-black/5"
                                    }`}
                                >
                                    {item.type === "video" ? (
                                        <video
                                            src={item.src}
                                            controls
                                            playsInline
                                            preload="metadata"
                                            aria-label={item.alt}
                                            onPlay={() => setIsVideoPlaying(true)}
                                            onPause={() => setIsVideoPlaying(false)}
                                            onEnded={() => setIsVideoPlaying(false)}
                                            className="size-full rounded-xl object-contain"
                                        />
                                    ) : (
                                        <img
                                            src={item.src}
                                            alt={item.alt}
                                            className={`size-full ${item.imgClassName || "object-cover"}`}
                                        />
                                    )}
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <div className="mt-12 flex items-center justify-between gap-4">
                        <div className="flex shrink-0 gap-2 md:gap-4">
                            <CarouselPrevious className="static left-0 top-0 size-12 -translate-y-0" />
                            <CarouselNext className="static left-0 top-0 size-12 -translate-y-0" />
                        </div>
                        <div className="flex flex-wrap items-center justify-end gap-y-2 md:pr-8 lg:pr-16">
                            {galleryItems.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={carouselState.handleDotClick(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                    className={carouselState.dotClassName(index)}
                                />
                            ))}
                        </div>
                    </div>
                </Carousel>
            </div>
        </section>
    );
}
