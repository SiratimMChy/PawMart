import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { TbCurrencyTaka } from "react-icons/tb";
import { AlertCircle } from "lucide-react";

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

    return (
        <div className="flex justify-center p-4 sm:p-6 lg:p-10 pb-24 bg-base-200 min-h-[70vh]">
            <title>Listing Details</title>

            {loading ? (
                <div className="flex justify-center items-center min-h-[50vh]">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            ) : error || !service ? (
                <div className="w-full max-w-md bg-base-100 rounded-2xl shadow-lg p-8 text-center self-center border border-base-content/10">
                    <AlertCircle className="w-12 h-12 text-error mx-auto mb-3" />
                    <h2 className="text-xl font-bold text-base-content mb-2">Listing Unavailable</h2>
                    <p className="text-base-content/70 mb-6">{error}</p>
                    <button
                        type="button"
                        onClick={() => navigate('/PetsAndSupplies')}
                        className="btn bg-linear-to-r from-blue-600 to-cyan-600 text-white border-none rounded-lg"
                    >
                        Browse Listings
                    </button>
                </div>
            ) : (
                <div className="w-full max-w-4xl bg-base-100 shadow-lg rounded-2xl overflow-hidden border border-base-content/10">
                    <img
                        src={service.imageUrl}
                        alt={service.name}
                        className="w-full h-64 sm:h-96 lg:h-[500px] object-cover"
                    />

                    <div className="p-4 sm:p-6 lg:p-8 text-base-content">
                        <h1 className="text-2xl sm:text-3xl font-bold mb-4">
                            {service.name}
                        </h1>

                        <div className="mb-6 space-y-2.5 text-sm sm:text-base">
                            <p>
                                <span className="font-semibold">Category: </span>
                                <span className="text-base-content/80">{service.category}</span>
                            </p>

                            <p>
                                <span className="font-semibold">Description: </span>
                                <span className="text-base-content/80">{service.description}</span>
                            </p>

                            <p>
                                <span className="font-semibold">Owner&apos;s Email: </span>
                                <span className="text-base-content/80 break-all">{service.email}</span>
                            </p>

                            <p className="flex items-center gap-1">
                                <span className="font-semibold">Price: </span>
                                {Number(service.price) === 0 ? (
                                    <span className="font-bold text-success">Free (Adoption)</span>
                                ) : (
                                    <span className="inline-flex items-center font-bold text-lg">
                                        {service.price}
                                        <TbCurrencyTaka className="w-5 h-5" />
                                    </span>
                                )}
                            </p>

                            <p>
                                <span className="font-semibold">Location: </span>
                                <span className="text-base-content/80">{service.location}</span>
                            </p>
                        </div>

                        <button
                            className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none rounded-lg font-semibold transition w-full sm:w-auto"
                            onClick={handleOrderClick}
                        >
                            Adopt / Order Now
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ViewDetails;