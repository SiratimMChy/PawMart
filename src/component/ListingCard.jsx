import React from 'react';
import { Link } from 'react-router';
import { motion as Motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { TbCurrencyTaka } from 'react-icons/tb';

const ListingCard = ({ listing }) => {
    const isFree = Number(listing?.price) === 0;

    return (
        <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="group bg-base-100 w-full rounded-2xl overflow-hidden border border-base-content/10 hover:border-primary/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
        >
            {/* Image */}
            <div className="relative w-full h-56 overflow-hidden bg-base-200">
                <img
                    src={listing?.imageUrl}
                    alt={listing?.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {listing?.category && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-950/60 backdrop-blur-md text-white border border-white/15">
                        {listing.category}
                    </span>
                )}
            </div>

            {/* Body */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                    <h3 className="font-bold text-base sm:text-lg text-base-content line-clamp-1 group-hover:text-primary transition-colors">
                        {listing?.name}
                    </h3>
                    {listing?.location && (
                        <p className="flex items-center gap-1.5 text-xs sm:text-sm text-base-content/65 truncate">
                            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span className="truncate">{listing.location}</span>
                        </p>
                    )}
                </div>

                <div className="pt-3 border-t border-base-content/10 flex items-center justify-between gap-2">
                    <div className="flex items-center font-extrabold text-xl text-base-content">
                        {isFree ? (
                            <span className="text-success text-sm font-bold px-2.5 py-1 rounded-full bg-success/10">
                                Free
                            </span>
                        ) : (
                            <>
                                <span>{listing?.price}</span>
                                <TbCurrencyTaka className="w-5 h-5" />
                            </>
                        )}
                    </div>

                    <Link
                        to={`/details/${listing?._id}`}
                        className="btn btn-sm rounded-xl bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none px-4 font-semibold"
                    >
                        See Details
                    </Link>
                </div>
            </div>
        </Motion.div>
    );
};

export default ListingCard;
