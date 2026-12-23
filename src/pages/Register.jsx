import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../firebase/firebase.config';
import { FcGoogle } from 'react-icons/fc';
import { toast } from 'react-toastify';
import axios from 'axios';
import { User, Mail, Lock, Eye, EyeOff, ArrowLeft, ArrowRight, PawPrint, ShieldCheck, HeartHandshake } from 'lucide-react';
import PhotoUploadInput from '../component/PhotoUploadInput';
import logo from '../assets/logo.png';

const Register = () => {
    const { registrationWithEmailAndPassword, setUser, handleSignupWithGoogle } = useContext(AuthContext);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const name = e.target.name.value;
        const file = e.target.photoUrl.files[0];

        if (password.length < 6) {
            return toast.error('Password must be at least 6 characters long.');
        }
        if (!/[A-Z]/.test(password)) {
            return toast.error('Password must contain at least one uppercase letter.');
        }
        if (!/[a-z]/.test(password)) {
            return toast.error('Password must contain at least one lowercase letter.');
        }

        setIsLoading(true);
        try {
            let photoURL = '';
            if (file) {
                const imgData = new FormData();
                imgData.append('image', file);
                const res = await axios.post(
                    `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
                    imgData
                );
                if (!res.data.success) throw new Error('Photo upload failed');
                photoURL = res.data.data.display_url;
            }

            const userCredential = await registrationWithEmailAndPassword(email, password);
            await updateProfile(auth.currentUser, {
                displayName: name,
                photoURL,
            });
            setUser({
                ...userCredential.user,
                displayName: name,
                photoURL: photoURL || userCredential.user?.photoURL,
            });
            toast.success('Registration successful!');
            navigate('/login');
        } catch (error) {
            toast.error(error.message || 'Registration failed. Please try again.');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const SignUpWithGoogle = () => {
        handleSignupWithGoogle()
            .then(async (result) => {
                const user = result.user;
                const googlePhoto = user?.providerData?.find(
                    (p) => p.providerId === 'google.com'
                )?.photoURL;
                if (!user?.photoURL && googlePhoto) {
                    await updateProfile(user, { photoURL: googlePhoto });
                }
                setUser(user);
                toast.success('Google signup successful!');
                navigate('/');
            })
            .catch(error => {
                toast.error(error.message);
                console.error(error);
            });
    };

    return (
        <section className='flex items-center justify-center min-h-screen px-4 py-5 bg-base-200/60'>
            <title>Registration</title>

            <div className="w-full max-w-4xl bg-base-100 rounded-3xl shadow-xl border border-base-content/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                {/* Left Brand Panel */}
                <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 bg-[#0b1324] text-white overflow-hidden">
                    <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 right-0 w-64 h-64 rounded-full bg-cyan-500/20 blur-3xl" />

                    <Link to="/" className="relative z-10 inline-flex items-center gap-2.5 w-fit">
                        <img src={logo} alt="PawMart Logo" className="w-9 h-9" />
                        <span className="text-xl font-extrabold bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                            PawMart
                        </span>
                    </Link>

                    <div className="relative z-10 space-y-6 my-8">
                        <div>
                            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300/90 mb-3">
                                <span className="w-5 h-px bg-linear-to-r from-blue-400 to-cyan-300" />
                                Join PawMart
                            </div>
                            <h2 className="text-3xl font-bold leading-tight tracking-tight">
                                Give every paw a{' '}
                                <span className="bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                                    loving home.
                                </span>
                            </h2>
                        </div>

                        <div className="space-y-3 text-sm text-slate-300/90">
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                                    <PawPrint className="w-4 h-4" />
                                </span>
                                <span>Post adoption &amp; supply listings easily</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                                    <HeartHandshake className="w-4 h-4" />
                                </span>
                                <span>Track orders &amp; connect with owners</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                                    <ShieldCheck className="w-4 h-4" />
                                </span>
                                <span>Trusted community across Bangladesh</span>
                            </div>
                        </div>
                    </div>

                    <p className="relative z-10 text-xs text-slate-400">
                        PawMart • Adoption &amp; Care
                    </p>
                </div>

                {/* Right Form Panel */}
                <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-base-content/60 hover:text-primary transition-colors w-fit mb-3 group"
                    >
                        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                        <span>Back to Home</span>
                    </Link>

                    <div className="mb-4">
                        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-1">
                            <span className="w-4 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
                            Get Started
                        </span>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-base-content tracking-tight">
                            Create{' '}
                            <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                Account
                            </span>
                        </h1>
                        <p className="text-xs sm:text-sm text-base-content/65 mt-0.5">
                            Join PawMart in just a few seconds.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        {/* Name Field */}
                        <div className="form-control">
                            <label className="label py-1">
                                <span className="label-text text-sm font-semibold">Full Name</span>
                            </label>
                            <label className="input input-bordered rounded-xl flex items-center gap-2.5 w-full bg-base-100 focus-within:border-primary focus-within:outline-none">
                                <User className="w-4 h-4 text-primary shrink-0" />
                                <input
                                    name='name'
                                    type="text"
                                    className="grow text-sm"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </label>
                        </div>

                        {/* Email Field */}
                        <div className="form-control">
                            <label className="label py-1">
                                <span className="label-text text-sm font-semibold">Email Address</span>
                            </label>
                            <label className="input input-bordered rounded-xl flex items-center gap-2.5 w-full bg-base-100 focus-within:border-primary focus-within:outline-none">
                                <Mail className="w-4 h-4 text-primary shrink-0" />
                                <input
                                    name='email'
                                    type="email"
                                    className="grow text-sm"
                                    placeholder="you@example.com"
                                    required
                                />
                            </label>
                        </div>

                        {/* Profile Photo Field */}
                        <PhotoUploadInput
                            id="photoUrl"
                            name="photoUrl"
                            label="Attach Photo"
                            required
                        />

                        {/* Password Field */}
                        <div className="form-control">
                            <label className="label py-1">
                                <span className="label-text text-sm font-semibold">Password</span>
                            </label>
                            <label className="input input-bordered rounded-xl flex items-center gap-2.5 w-full bg-base-100 focus-within:border-primary focus-within:outline-none">
                                <Lock className="w-4 h-4 text-primary shrink-0" />
                                <input
                                    name='password'
                                    type={showPassword ? "text" : "password"}
                                    className="grow text-sm"
                                    placeholder="Create a strong password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="text-base-content/50 hover:text-base-content transition-colors cursor-pointer"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </label>
                            <p className="text-xs text-base-content/55 mt-1.5">
                                Must be 6+ characters with uppercase &amp; lowercase letters.
                            </p>
                        </div>

                        {/* Register Button */}
                        <button
                            className="group btn w-full bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold mt-1 disabled:opacity-70"
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    <span>Create Account</span>
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                </>
                            )}
                        </button>

                        {/* Divider */}
                        <div className="divider text-xs text-base-content/50 my-1">OR</div>

                        {/* Google Sign Up */}
                        <button
                            onClick={SignUpWithGoogle}
                            type="button"
                            className="btn w-full bg-transparent border border-base-content/20 hover:border-primary hover:bg-primary/5 text-base-content rounded-xl shadow-none font-semibold flex items-center justify-center gap-2.5"
                        >
                            <FcGoogle className="text-xl" />
                            <span>Continue with Google</span>
                        </button>

                        {/* Login Link */}
                        <p className="text-center text-sm text-base-content/70 pt-1">
                            Already have an account?{' '}
                            <Link
                                className='text-primary font-semibold hover:underline'
                                to="/login"
                            >
                                Login Now
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Register;
