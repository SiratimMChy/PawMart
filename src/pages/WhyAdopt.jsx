import { Heart, Home, PawPrint, Stethoscope } from 'lucide-react';
import React from 'react';

const WhyAdopt = () => {
    const benefits = [
        {
            icon: PawPrint,
            title: "Save a Life",
            description:
                "Every adoption rescues a vulnerable animal from uncertainty and gives them a second chance at happiness, safety, and love.",
        },
        {
            icon: Home,
            title: "Reduce Homelessness",
            description:
                "Your adoption frees up vital shelter resources, allowing more animals to receive the care they need. Make a difference in your community.",
        },
        {
            icon: Heart,
            title: "Unconditional Love",
            description:
                "Welcome a loyal companion who brings endless joy, affection, and meaningful moments into your everyday life.",
        },
        {
            icon: Stethoscope,
            title: "Health-Checked & Verified Pets",
            description:
                "All listed pets undergo basic health checks and vaccinations, ensuring safer and more confident adoption decisions.",
        },
    ];

    return (
        <section className="py-14 sm:py-16 bg-base-100 transition-colors duration-300">
            <div className="page-container">
                {/* Header */}
                <div className="text-center mb-10 sm:mb-12">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                        <span className="w-5 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
                        Why Choose PawMart
                    </span>

                    <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-base-content tracking-tight">
                        Adopt with <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Confidence</span>
                    </h2>

                    <p className="text-base-content/70 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                        At PawMart, we believe every pet deserves a loving home. Adoption doesn&apos;t just save lives—it enriches yours.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={index}
                                className="group bg-base-100 w-full rounded-2xl border border-base-content/10 hover:border-primary/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full p-7"
                            >
                                {/* Icon */}
                                <div className="w-14 h-14 bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-primary group-hover:from-blue-600 group-hover:to-cyan-600 group-hover:text-white rounded-2xl flex items-center justify-center mb-5 transition-all duration-300">
                                    <Icon className="w-7 h-7" />
                                </div>

                                {/* Title & Description */}
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-base-content mb-2.5 group-hover:text-primary transition-colors">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-base-content/70 text-sm leading-relaxed">
                                        {benefit.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyAdopt;
