import React from 'react';
import { Award, ShieldCheck, Stethoscope } from 'lucide-react';

const PetHeroes = () => {
    const heroes = [
        {
            id: 1,
            name: "Dr. Kevin Frost",
            specialization: "Cold Weather Nutrition",
            experience: "6 Years Exp.",
            image: "https://i.ibb.co.com/5WTyZ3TB/12596.jpg",
        },
        {
            id: 2,
            name: "Dr. Sarah Malik",
            specialization: "Senior Dog Care Specialist",
            experience: "8 Years Exp.",
            image: "https://i.ibb.co.com/XxzXjQsQ/portrait-young-female-doctor.jpg",
        },
        {
            id: 3,
            name: "Dr. Akram Khan",
            specialization: "Veterinary Surgeon",
            experience: "12 Years Exp.",
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
        },
        {
            id: 4,
            name: "Dr. Aaradhya Das",
            specialization: "Animal Behavioral Therapist",
            experience: "5 Years Exp.",
            image: "https://i.ibb.co.com/PG4wfqZL/pleased-young-female-doctor-wearing-medical-robe-stethoscope-around-neck-standing-with-closed-postur.jpg"
        }
    ];

    return (
        <section className="py-14 sm:py-16 bg-base-200 mt-10 transition-colors duration-300">
            <div className="page-container">
                {/* Section Header */}
                <div className="text-center mb-10 sm:mb-12">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-primary border border-primary/20 mb-3">
                        <Stethoscope className="w-3.5 h-3.5" />
                        Our Experts
                    </span>

                    <h2 className="text-3xl sm:text-4xl font-bold text-base-content mb-3">
                        Meet Our <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Pet Heroes</span>
                    </h2>

                    <p className="text-base-content/70 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
                        Dedicated professionals committed to the health and happiness of every animal.
                    </p>
                </div>

                {/* Heroes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {heroes.map((hero) => (
                        <div
                            key={hero.id}
                            className="group bg-base-100 rounded-2xl shadow-sm overflow-hidden border border-base-content/10 hover:border-primary/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                        >
                            {/* Portrait Image */}
                            <div className="relative w-full h-72 sm:h-68 overflow-hidden bg-base-200">
                                <img
                                    src={hero.image}
                                    alt={hero.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-slate-950/60 via-slate-950/20 to-transparent" />

                                {/* Experience Pill */}
                                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-950/60 backdrop-blur-md text-white border border-white/20">
                                    <Award className="w-3.5 h-3.5 text-cyan-300" />
                                    {hero.experience}
                                </span>
                            </div>

                            {/* Info */}
                            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-lg sm:text-xl text-base-content mb-1 flex items-center gap-1.5">
                                        <span className="truncate">{hero.name}</span>
                                        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                                    </h3>

                                    <p className="text-primary font-medium text-sm flex items-center gap-1.5">
                                        <Stethoscope className="w-4 h-4 shrink-0 opacity-80" />
                                        <span className="truncate">{hero.specialization}</span>
                                    </p>
                                </div>

                                <div className="pt-3 border-t border-base-content/10 flex items-center justify-between text-xs text-base-content/60">
                                    <span>Veterinary Care</span>
                                    <span className="w-2 h-2 rounded-full bg-linear-to-r from-blue-600 to-cyan-600" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PetHeroes;
