import React from 'react';
import { Heart, Users, Shield, Handshake } from 'lucide-react';

const About = () => {
    const values = [
        {
            icon: Heart,
            title: "Animal Welfare",
            description: "We prioritize the health, safety, and well-being of every animal on our platform through careful verification and support."
        },
        {
            icon: Shield,
            title: "Trust & Transparency",
            description: "Building trust through verified listings, honest communication, and transparent processes between adopters and pet owners."
        },
        {
            icon: Users,
            title: "Community Support",
            description: "Fostering a supportive community of pet lovers who share knowledge, resources, and experiences."
        },
        {
            icon: Handshake,
            title: "Responsible Adoption",
            description: "Promoting responsible pet ownership through education, guidance, and ongoing support for new pet parents."
        }
    ];

    return (
        <section className="py-14 sm:py-16 bg-base-200 transition-colors duration-300">
            <div className="page-container">
                {/* Header */}
                <div className="text-center mb-10 sm:mb-12">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                        <span className="w-5 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
                        About PawMart
                    </span>

                    <h2 className="text-3xl sm:text-4xl font-bold text-base-content tracking-tight mb-3">
                        Bangladesh&apos;s Trusted{' '}
                        <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                            Pet Adoption Platform
                        </span>
                    </h2>

                    <p className="text-base-content/70 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                        Connecting pet owners with loving adopters across Bangladesh through a safe, transparent marketplace for adoption and everyday pet care.
                    </p>
                </div>

                {/* Core Values Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {values.map((value, index) => {
                        const Icon = value.icon;
                        return (
                            <div
                                key={index}
                                className="group bg-base-100 w-full rounded-2xl border border-base-content/10 hover:border-primary/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full p-6 sm:p-7"
                            >
                                <div className="w-12 h-12 bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-primary group-hover:from-blue-600 group-hover:to-cyan-600 group-hover:text-white rounded-xl flex items-center justify-center mb-5 transition-all duration-300">
                                    <Icon className="w-6 h-6" />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-lg sm:text-xl font-bold text-base-content mb-2 group-hover:text-primary transition-colors">
                                        {value.title}
                                    </h3>
                                    <p className="text-base-content/70 leading-relaxed text-sm">
                                        {value.description}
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

export default About;
