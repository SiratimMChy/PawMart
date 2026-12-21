import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion as Motion } from "motion/react";
import { TbCurrencyTaka } from "react-icons/tb";
import { MdOutlineCategory, MdOutlineLocationOn } from "react-icons/md";
import { Search, AlertCircle } from "lucide-react";

const PetsAndSupplies = () => {
    const [services, setServices] = useState([]);
    const [category, setCategory] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reloadTick, setReloadTick] = useState(0);

    useEffect(() => {
        let cancelled = false;
        fetch(`https://pawmart-beige.vercel.app/listings?category=${category}`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to load listings');
                return res.json();
            })
            .then(data => {
                if (!cancelled) {
                    setServices(Array.isArray(data) ? data : []);
                    setError('');
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setError('Could not load listings right now. Please try again.');
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [category, reloadTick]);

    const handleCategoryChange = (nextCategory) => {
        setLoading(true);
        setError('');
        setCategory(nextCategory);
    };

    const handleRetry = () => {
        setLoading(true);
        setError('');
        setReloadTick(t => t + 1);
    };

    const filteredServices = services.filter(service =>
        service?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleClearFilters = () => {
        setSearchTerm('');
        if (category !== '') {
            handleCategoryChange('');
        }
    };

    return (
        <div className='page-container py-6 pb-20'>
            <title>Pets & Supplies</title>

            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-2 mb-8'>
                <label className="input input-bordered flex items-center gap-2 w-full sm:max-w-xs">
                    <Search className="w-4 h-4 text-base-content/60" />
                    <input
                        type="text"
                        value={searchTerm}
                        placeholder="Search by name..."
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="grow"
                    />
                </label>

                <select
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    aria-label="Filter by category"
                    className="select select-bordered w-full sm:w-56"
                >
                    <option value="">All Categories</option>
                    <option value="Pets">Pets</option>
                    <option value="Food">Food</option>
                    <option value="Accessories">Accessories</option>
                    <option value="CareProducts">Care Products</option>
                </select>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 mb-8">
                    {Array.from({ length: 8 }).map((_, idx) => (
                        <div key={idx} className="card bg-base-100 w-full shadow-sm border border-base-content/10 overflow-hidden">
                            <div className="skeleton h-64 w-full rounded-none" />
                            <div className="p-5 space-y-3">
                                <div className="skeleton h-6 w-3/4" />
                                <div className="flex justify-between">
                                    <div className="skeleton h-4 w-20" />
                                    <div className="skeleton h-4 w-24" />
                                </div>
                                <div className="flex justify-between items-center pt-2">
                                    <div className="skeleton h-7 w-16" />
                                    <div className="skeleton h-10 w-24 rounded-lg" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : error ? (
                <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-base-100 rounded-2xl border border-base-content/10">
                    <AlertCircle className="w-12 h-12 text-error mb-3" />
                    <h3 className="text-xl font-bold text-base-content mb-2">Something went wrong</h3>
                    <p className="text-base-content/70 mb-6">{error}</p>
                    <button
                        type="button"
                        onClick={handleRetry}
                        className="btn bg-linear-to-r from-blue-600 to-cyan-600 text-white border-none rounded-lg"
                    >
                        Try Again
                    </button>
                </div>
            ) : filteredServices.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-base-100 rounded-2xl border border-base-content/10">
                    <h3 className="text-xl font-bold text-base-content mb-2">No listings found</h3>
                    <p className="text-base-content/70 mb-6">
                        Try adjusting your search or selecting a different category.
                    </p>
                    {(searchTerm || category) && (
                        <button
                            type="button"
                            onClick={handleClearFilters}
                            className="btn btn-outline rounded-lg"
                        >
                            Clear Filters
                        </button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center mt-4 mb-8">
                    {filteredServices.map(service => (
                        <Motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                            key={service._id}
                            className="card bg-base-100 w-full max-w-lg shadow-sm hover:shadow-md transition-shadow border border-base-content/10 flex flex-col h-full"
                        >
                            <figure>
                                <img
                                    src={service?.imageUrl}
                                    alt={service?.name}
                                    loading="lazy"
                                    className="w-full h-64 object-cover"
                                />
                            </figure>

                            <div className="card-body p-5 flex-1 flex flex-col justify-between">
                                <div>
                                    <h2 className="card-title mb-2 font-bold">{service?.name}</h2>
                                    <div className="flex justify-between gap-2 text-sm text-base-content/80">
                                        <span className="flex items-center gap-1 font-medium truncate">
                                            <MdOutlineCategory className="w-4 h-4 shrink-0" /> {service?.category}
                                        </span>
                                        <span className="flex items-center gap-1 font-medium truncate">
                                            <MdOutlineLocationOn className="w-4 h-4 shrink-0" /> {service?.location}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex justify-between mt-4 items-center">
                                    <h2 className="flex items-center font-bold text-2xl">
                                        {Number(service?.price) === 0 ? (
                                            <span className="text-success text-lg">Free</span>
                                        ) : (
                                            <>
                                                <span>{service?.price}</span>
                                                <TbCurrencyTaka className="w-6 h-6" />
                                            </>
                                        )}
                                    </h2>

                                    <Link
                                        to={`/details/${service?._id}`}
                                        className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none rounded-lg"
                                    >
                                        See Details
                                    </Link>
                                </div>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PetsAndSupplies;