import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { useParams } from 'react-router';
import axios from 'axios';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import PhotoUploadInput from '../component/PhotoUploadInput';

const UpdateDetails = () => {
    const { user } = useContext(AuthContext);
    const { id } = useParams();
    const [listingDetails, setListingDetails] = useState();
    const [category, setCategory] = useState(listingDetails?.category);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        axios.get(`https://pawmart-beige.vercel.app/listings/${id}`)
            .then(res => {
                setListingDetails(res.data);
                setCategory(res.data.category);
            })
            .catch(err => console.log(err));
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const category = form.category.value;
        const priceValue = parseInt(form.price.value);
        const location = form.location.value;
        const description = form.description.value;
        const date = form.date.value;
        const email = form.email.value;
        const file = form.imageUrl.files[0];

        setLoading(true);
        try {
            let imageUrl = listingDetails?.imageUrl || '';
            if (file) {
                const imgData = new FormData();
                imgData.append('image', file);
                const imgRes = await axios.post(
                    `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
                    imgData
                );
                if (!imgRes.data.success) throw new Error('Photo upload failed');
                imageUrl = imgRes.data.data.display_url;
            }

            const formData = {
                name,
                category,
                price: priceValue,
                location,
                description,
                imageUrl,
                date,
                email,
                createAt: listingDetails?.createAt,
            };

            await axios.put(`https://pawmart-beige.vercel.app/update/${id}`, formData);
            navigate('/MyListing');
            Swal.fire({
                title: "Successfully Updated",
                icon: "success"
            });
            form.reset();
        } catch (err) {
            console.log(err);
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Failed to update listing!"
            });
        } finally {
            setLoading(false);
        }
    };
      return (
        <div className="max-w-xl mx-auto bg-base-100 shadow-lg rounded-2xl p-8 mt-10 mb-10 border border-base-content/10">
            <h2 className="text-3xl font-bold mb-6 text-center">
                Update Listing
            </h2>

            <form onSubmit={handleUpdate} className="space-y-3">

                {/* Name */}
                <div>
                    <label className="label">Product/Pet Name</label>
                    <input
                        defaultValue={listingDetails?.name}
                        type="text"
                        name="name"
                        className="input input-bordered w-full"
                        placeholder="Enter name"
                        required
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="label">Category</label>
                    <select
                        value={category}
                        name="category"
                        onChange={(e) => setCategory(e.target.value)}
                        className="select select-bordered w-full"
                    >
                        <option value="Pets">Pets</option>
                        <option value="Food">Food</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Care Products">Care Products</option>
                    </select>
                </div>

                {/* Price */}
                <div>
                    <label className="label">Price</label>
                    <input
                        defaultValue={listingDetails?.price}
                        type="number"
                        name="price"
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Location */}
                <div>
                    <label className="label">Location</label>
                    <input
                        defaultValue={listingDetails?.location}
                        type="text"
                        name="location"
                        className="input input-bordered w-full"
                        placeholder="Enter location"
                        required
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="label">Description</label>
                    <textarea
                        defaultValue={listingDetails?.description}
                        name="description"
                        className="textarea textarea-bordered w-full"
                        rows="2"
                        placeholder="Write details..."
                        required
                    ></textarea>
                </div>

                {/* Attach Image */}
                <PhotoUploadInput
                    id="updateListingImage"
                    name="imageUrl"
                    label="Attach Photo"
                    initialPreview={listingDetails?.imageUrl || ''}
                />

                {/* Date */}
                <div>
                    <label className="label">Pick Up Date</label>
                    <input
                        defaultValue={listingDetails?.date}
                        type="date"
                        name="date"
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="label">Email</label>
                    <input
                        value={user?.email}
                        type="email"
                        name="email"
                        readOnly
                        className="input input-bordered w-full bg-base-200"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 w-full text-white border-none shadow-none rounded-xl font-semibold mt-2 disabled:opacity-70"
                >
                    {loading ? <span className="loading loading-spinner loading-sm"></span> : null}
                    <span>{loading ? 'Updating...' : 'Update Listing'}</span>
                </button>
            </form>
        </div>
    );
};
export default UpdateDetails;




