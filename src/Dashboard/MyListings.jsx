import React, { useEffect } from 'react';
import { useContext } from 'react';
import { useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router';
import axios from 'axios';
import Swal from 'sweetalert2';

const MyListings = () => {
    const [myListings, setMyListsings] = useState([]);
    const { user } = useContext(AuthContext);
    useEffect(() => {
        fetch(`https://pawmart-beige.vercel.app/my-listings?email=${user?.email}`)
            .then(res => res.json())
            .then(data => {
                setMyListsings(data);
            })
            .catch(err => console.log(err));
    }, [user?.email]);

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`https://pawmart-beige.vercel.app/delete/${id}`)
                    .then(res => {
                        console.log(res.data);
                        if (res.data.deletedCount == 1) {
                            const remaining = myListings.filter(listing => listing._id !== id);
                            setMyListsings(remaining);
                        }

                    })
                    .catch(err => {
                        console.log(err)
                    });
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }
        });

    }
    return (

        <div className="p-2 sm:p-4 lg:p-6">
            <title>My Listings</title>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-base-content">My Listings</h1>
                    <p className="text-sm text-base-content/60">Manage, edit, or remove your posted pets and supplies.</p>
                </div>
                <Link
                    to="/dashboard/AddListing"
                    className="btn btn-sm sm:btn-md bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold self-start sm:self-auto"
                >
                    + Add Listing
                </Link>
            </div>

            <div className="bg-base-100 rounded-2xl border border-base-content/10 shadow-sm overflow-x-auto">
                <table className="table">
                    <thead className="bg-base-200/60">
                        <tr>
                            <th>Name &amp; Category</th>
                            <th>Price</th>
                            <th>Description</th>
                            <th className="text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {myListings?.map(listing => (
                            <tr key={listing._id} className="hover:bg-base-200/40 transition-colors">
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="rounded-xl h-14 w-14 overflow-hidden border border-base-content/10">
                                                <img
                                                    src={listing?.imageUrl}
                                                    alt={listing?.name || "Listing Image"}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="font-bold text-base-content">{listing?.name}</div>
                                            <div className="text-xs text-primary font-medium">
                                                {listing?.category}
                                            </div>
                                        </div>
                                    </div>
                                </td>

                                <td>
                                    <div className="text-sm font-semibold">
                                        {Number(listing?.price) === 0 ? (
                                            <span className="text-success">Free</span>
                                        ) : `${listing?.price} ৳`}
                                    </div>
                                </td>

                                <td>
                                    <div className="text-sm text-base-content/70 max-w-xs line-clamp-2">
                                        {listing?.description}
                                    </div>
                                </td>

                                <td>
                                    <div className="flex justify-end gap-2">
                                        <Link
                                            to={`/UpdateDetails/${listing._id}`}
                                            className="btn btn-sm bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold px-4"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(listing?._id)}
                                            className="btn btn-sm bg-linear-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white border-none shadow-none rounded-xl font-semibold px-4"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>


    );
};

export default MyListings;