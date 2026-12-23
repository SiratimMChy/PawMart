import React, { useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import img3 from '../assets/img3.jpg';
import img4 from '../assets/img4.jpg';

const slides = [
    {
        img: img1,
        eyebrow: "Adoption & Care",
        titleStart: "Find Your",
        titleAccent: "Furry Friend",
        titleEnd: "Today.",
        subtitle: "Connect with caring local owners and discover healthy pets waiting for a loving home.",
        alt: "Golden retriever running happily across a sunny field",
        ctaText: "Adopt a Pet",
        ctaTo: "/Pets/Pets",
        secondaryText: "Post a Listing",
        secondaryTo: "/dashboard/AddListing",
    },
    {
        img: img2,
        eyebrow: "Second Chances",
        titleStart: "Adopt, Don't Shop ",
        titleAccent: "Change a Life.",
        titleEnd: "",
        subtitle: "Every adoption gives a loyal companion a safe, warm place to grow with your family.",
        alt: "Three smiling friends holding an adopted cat",
        ctaText: "Why Adopt",
        ctaTo: "/whyadopt",
        secondaryText: "Animal Welfare",
        secondaryTo: "/bd-org",
    },
    {
        img: img3,
        eyebrow: "Love & Family",
        titleStart: "Bring Home",
        titleAccent: "Warmth & Joy.",
        titleEnd: "",
        subtitle: "Share unforgettable everyday moments with a companion who makes your house feel alive.",
        alt: "Happy family playing with their white puppy outdoors",
        ctaText: "PetCare Tips",
        ctaTo: "/tips",
        secondaryText: "Meet Pet Heroes",
        secondaryTo: "/petheros",
    },
    {
        img: img4,
        eyebrow: "Everyday Essentials",
        titleStart: "Care Made for",
        titleAccent: "Every Paw.",
        titleEnd: "",
        subtitle: "Nutritious food, playful toys, and thoughtful care products curated for happy pets.",
        alt: "Young girl playing with a dachshund dog and a blue toy ring",
        ctaText: "Shop Food",
        ctaTo: "/Food/Food",
        secondaryText: "Accessories",
        secondaryTo: "/Accessories/Accessories",
    },
];

const Slider = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="page-container mt-7 sm:mt-8">
            <div className="relative w-full rounded-2xl overflow-hidden isolate">
                <Swiper
                    loop={true}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    speed={750}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 5500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    modules={[Navigation, Pagination, Autoplay, EffectFade]}
                    className="hero-swiper w-full rounded-2xl overflow-hidden"
                >
                    {slides.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative flex flex-col-reverse lg:flex-row items-stretch w-full min-h-full">
                                {/* Left: Dark Editorial Content Panel */}
                                <div className="relative z-20 flex flex-1 lg:flex-initial items-center w-full lg:w-[40%] xl:w-[36%] shrink-0 overflow-hidden bg-[#0b1324] px-4 sm:px-10 lg:pl-12 xl:pl-12 lg:pr-6 pt-6 pb-14 sm:pt-8 sm:pb-14 lg:py-10">
                                    {/* Ambient subtle brand glow on left content panel */}
                                    <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl" />
                                    <div className="pointer-events-none absolute -bottom-24 right-0 w-64 h-64 rounded-full bg-cyan-500/15 blur-3xl" />

                                    <div className="relative z-10 space-y-3.5 sm:space-y-4 max-w-lg">
                                        <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300/90">
                                            <span className="w-5 h-px bg-linear-to-r from-blue-400 to-cyan-300" />
                                            <span>{slide.eyebrow}</span>
                                        </div>

                                        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-bold text-white tracking-tight leading-[1.12]">
                                            {slide.titleStart}{' '}
                                            <span className="bg-linear-to-r from-blue-400 via-cyan-300 to-cyan-200 bg-clip-text text-transparent">
                                                {slide.titleAccent}
                                            </span>
                                            {slide.titleEnd ? ` ${slide.titleEnd}` : ''}
                                        </h1>

                                        <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed max-w-md">
                                            {slide.subtitle}
                                        </p>

                                        <div className="flex flex-nowrap items-center gap-2 sm:gap-3 pt-2">
                                            <Link
                                                to={slide.ctaTo}
                                                className="group btn btn-sm sm:btn-md bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl px-3 sm:px-6 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200"
                                            >
                                                <span>{slide.ctaText}</span>
                                                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                                            </Link>

                                            <Link
                                                to={slide.secondaryTo}
                                                className="btn btn-sm sm:btn-md bg-transparent border border-cyan-400/50 hover:border-cyan-300 hover:bg-linear-to-r hover:from-blue-600/20 hover:to-cyan-600/20 text-white shadow-none rounded-xl px-3 sm:px-5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200"
                                            >
                                                <span>{slide.secondaryText}</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: 100% Clear Uncropped 3:2 Image */}
                                <div className="w-full lg:flex-1 aspect-3/2 overflow-hidden">
                                    <img
                                        className="w-full h-full object-cover object-center block scale-[1.005]"
                                        src={slide.img}
                                        alt={slide.alt}
                                        loading={index === 0 ? "eager" : "lazy"}
                                    />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Minimal Slide Counter */}
                <div className="hidden sm:flex items-center gap-2 absolute bottom-4 right-5 z-20 px-2.5 py-1 rounded-full bg-slate-950/50 backdrop-blur-sm text-xs font-mono tracking-wider text-white/90 pointer-events-none select-none">
                    <span className="text-white font-semibold">
                        {String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="w-5 h-px bg-white/35" />
                    <span className="text-white/60">
                        {String(slides.length).padStart(2, '0')}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Slider;
