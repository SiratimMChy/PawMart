import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { TbCurrencyTaka } from "react-icons/tb";
import { AlertCircle, ArrowLeft, ArrowRight, MapPin, Mail, Tag, ShoppingBag } from "lucide-react";

const ViewDetails = () => {
    const [service, setService] = useState(null);
    const [fetchedId, setFetchedId] = useState(null);
    const [error, setError] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();

    const loading = fetchedId !== id;

    useEffect(() => {
        let cancelled = false;
        fetch(`https://pawmart-beige.vercel.app/listings/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Listing not found');
                return res.json();
            })
            .then(data => {
                if (!data || !data._id) {
                    throw new Error('Listing not found');
                }
                if (!cancelled) {
                    setService(data);
                    setError('');
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setService(null);
                    setError('Could not find this listing. It may have been removed.');
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setFetchedId(id);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    const handleOrderClick = () => {
        navigate(`/orderpage/${id}`);
    };

    const isFree = Number(service?.price) === 0;

    return (
        <section className="bg-base-200/50 min-h-[75vh] py-8 sm:py-10 pb-20">
            <title>Listing Details</title>

            <div className="page-container">
                {/* Back Link */}
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/75 hover:text-primary transition-colors mb-6 cursor-pointer group"
                >
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    <span>Back</span>
                </button>

                {loading ? (
                    <div className="bg-base-100 rounded-3xl overflow-hidden shadow-sm border border-base-content/10 grid grid-cols-1 lg:grid-cols-12">
                        <div className="lg:col-span-7 skeleton h-72 sm:h-96 lg:h-[500px] rounded-none" />
                        <div className="lg:col-span-5 p-6 sm:p-8 space-y-5">
                            <div className="skeleton h-8 w-3/4" />
                            <div className="skeleton h-16 w-full rounded-2xl" />
                            <div className="skeleton h-20 w-full" />
                            <div className="space-y-3">
                                <div className="skeleton h-5 w-2/3" />
                                <div className="skeleton h-5 w-1/2" />
                                <div className="skeleton h-5 w-3/4" />
                            </div>
                            <div className="skeleton h-12 w-full rounded-xl mt-4" />
                        </div>
                    </div>
                ) : error || !service ? (
                    <div className="max-w-md mx-auto bg-base-100 rounded-3xl shadow-sm p-8 text-center border border-base-content/10">
                        <div className="w-14 h-14 rounded-2xl bg-error/10 text-error flex items-center justify-center mx-auto mb-4">
                            <AlertCircle className="w-7 h-7" />
                        </div>
                        <h2 className="text-xl font-bold text-base-content mb-2">Listing Unavailable</h2>
                        <p className="text-sm text-base-content/70 mb-6">{error}</p>
                        <button
                            type="button"
                            onClick={() => navigate('/PetsAndSupplies')}
                            className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl px-6"
                        >
                            Browse Listings
                        </button>
                    </div>
                ) : (
                    <div className="bg-base-100 rounded-3xl overflow-hidden shadow-lg border border-base-content/10 grid grid-cols-1 lg:grid-cols-12">
                        {/* Left: Clear Image */}
                        <div className="lg:col-span-7 relative bg-base-200 overflow-hidden aspect-4/3 lg:aspect-auto lg:min-h-[480px]">
                            <img
                                src={service.imageUrl}
                                alt={service.name}
                                className="w-full h-full object-cover object-center"
                            />
                            {service.category && (
                                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-950/60 backdrop-blur-md text-white border border-white/15">
                                    {service.category}
                                </span>
                            )}
                        </div>

                        {/* Right: Details Panel */}
                        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                            <div className="space-y-5">
                                <div>
                                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                                        <span className="w-4 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
                                        PawMart Listing
                                    </span>
                                    <h1 className="text-2xl sm:text-3xl font-extrabold text-base-content tracking-tight leading-tight">
                                        {service.name}
                                    </h1>
                                </div>

                                {/* Price Highlight */}
                                <div className="rounded-2xl bg-base-200/70 border border-base-content/10 p-4 flex items-center justify-between">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
                                        {isFree ? 'Adoption Fee' : 'Price'}
                                    </span>
                                    {isFree ? (
                                        <span className="px-3 py-1 rounded-full bg-success/15 text-success font-bold text-sm">
                                            Free (Adoption)
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center font-extrabold text-2xl sm:text-3xl bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                            {service.price}
                                            <TbCurrencyTaka className="w-7 h-7 text-cyan-600" />
                                        </span>
                                    )}
                                </div>

                                {/* Description */}
                                <div>
                                    <h2 className="text-xs font-bold uppercase tracking-wider text-base-content/60 mb-1.5">
                                        Description
                                    </h2>
                                    <p className="text-sm sm:text-[15px] text-base-content/80 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Metadata Rows */}
                                <div className="space-y-3 pt-4 border-t border-base-content/10">
                                    <div className="flex items-center gap-3 text-sm">
                                        <span className="w-9 h-9 rounded-xl bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-primary flex items-center justify-center shrink-0">
                                            <Tag className="w-4 h-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-[11px] text-base-content/55 font-medium">Category</p>
                                            <p className="font-semibold text-base-content truncate">{service.category}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 text-sm">
                                        <span className="w-9 h-9 rounded-xl bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-primary flex items-center justify-center shrink-0">
                                            <MapPin className="w-4 h-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-[11px] text-base-content/55 font-medium">Location</p>
                                            <p className="font-semibold text-base-content truncate">{service.location}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 text-sm">
                                        <span className="w-9 h-9 rounded-xl bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-primary flex items-center justify-center shrink-0">
                                            <Mail className="w-4 h-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-[11px] text-base-content/55 font-medium">Owner&apos;s Email</p>
                                            <p className="font-semibold text-base-content break-all">{service.email}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={handleOrderClick}
                                    className="group btn flex-1 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold"
                                >
                                    <ShoppingBag className="w-4 h-4" />
                                    <span>{isFree ? 'Adopt Now' : 'Order Now'}</span>
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                </button>
                                <Link
                                    to="/PetsAndSupplies"
                                    className="btn bg-transparent border border-primary/45 hover:border-primary hover:bg-primary/10 text-primary shadow-none rounded-xl font-semibold px-6 transition-colors"
                                >
                                    More
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ViewDetails;
