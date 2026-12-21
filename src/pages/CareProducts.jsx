import React, { useEffect, useState } from 'react';
import ListingCard from '../component/ListingCard';

const CareProducts = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        fetch('https://pawmart-beige.vercel.app/listings?category=CareProducts')
            .then(res => res.json())
            .then(data => {
                if (!cancelled) setServices(Array.isArray(data) ? data : []);
            })
            .catch(err => console.error(err))
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section className='page-container py-8 pb-20'>
            <title>Care Products Category</title>
            <div className="mb-8">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                    <span className="w-5 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
                    Category
                </span>
                <h2 className='text-3xl sm:text-4xl font-bold text-base-content tracking-tight'>
                    Pet Care{' '}
                    <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        Products
                    </span>
                </h2>
            </div>

            {loading ? (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'>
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
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'>
                    {services.map(service => (
                        <ListingCard key={service._id} listing={service} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default CareProducts;
