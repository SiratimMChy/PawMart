import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import ListingCard from '../component/ListingCard';

const LatestListings = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        fetch('https://pawmart-beige.vercel.app/latest-listings')
            .then(res => res.json())
            .then(data => {
                if (!cancelled) {
                    setListings(Array.isArray(data) ? data : []);
                }
            })
            .catch(err => console.log(err))
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section className="page-container pt-6 pb-16">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                        <span className="w-5 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
                        Fresh Arrivals
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-base-content tracking-tight">
                        Latest{' '}
                        <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                            Listings
                        </span>
                    </h2>
                </div>

                <Link
                    to="/PetsAndSupplies"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-base-content/75 hover:text-primary transition-colors duration-200 group self-start sm:self-auto"
                >
                    <span>View All</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <div key={idx} className="bg-base-100 rounded-2xl overflow-hidden border border-base-content/10">
                            <div className="skeleton h-56 w-full rounded-none" />
                            <div className="p-5 space-y-3">
                                <div className="skeleton h-5 w-3/4" />
                                <div className="skeleton h-4 w-1/2" />
                                <div className="flex justify-between items-center pt-3">
                                    <div className="skeleton h-6 w-16" />
                                    <div className="skeleton h-8 w-24 rounded-xl" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {listings.map(listing => (
                        <ListingCard key={listing._id} listing={listing} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default LatestListings;
