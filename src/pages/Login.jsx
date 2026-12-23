import { signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import auth from '../firebase/firebase.config';
import { AuthContext } from '../Provider/AuthProvider';
import { FcGoogle } from "react-icons/fc";
import { toast } from 'react-toastify';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, ArrowRight, PawPrint, ShieldCheck, HeartHandshake } from 'lucide-react';
import logo from '../assets/logo.png';

const getAuthErrorMessage = (code) => {
    switch (code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
            return 'Invalid email or password. Please try again.';
        case 'auth/too-many-requests':
            return 'Too many failed attempts. Please try again later.';
        case 'auth/user-disabled':
            return 'This account has been disabled.';
        default:
            return 'Login failed. Please check your credentials and try again.';
    }
};

const Login = () => {
    const { setUser, handleSignupWithGoogle } = useContext(AuthContext);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const path = location.state ? location.state : '/';

    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        setIsLoading(true);

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                setUser(user);
                toast.success('Login successful!');
                navigate(path);
            })
            .catch((error) => {
                console.log(error);
                toast.error(getAuthErrorMessage(error.code));
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    const SignInWithGoogle = () => {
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
                toast.success('Google login successful!');
                navigate(path);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const hanldeforget = (e) => {
        e.preventDefault();
        const emailInput = e.target.form.email.value;
        if (!emailInput) {
            toast.error('Please enter your email first');
            return;
        }
        navigate(`/forgetpassword/${emailInput}`);
    };

    return (
        <section className='flex items-center justify-center min-h-screen px-4 py-6 bg-base-200/60'>
            <title>Login</title>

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
                                Welcome Back
                            </div>
                            <h2 className="text-3xl font-bold leading-tight tracking-tight">
                                Your trusted{' '}
                                <span className="bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                                    pet community
                                </span>{' '}
                                awaits.
                            </h2>
                        </div>

                        <div className="space-y-3 text-sm text-slate-300/90">
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                                    <PawPrint className="w-4 h-4" />
                                </span>
                                <span>Manage your pet listings &amp; orders</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                                    <HeartHandshake className="w-4 h-4" />
                                </span>
                                <span>Connect with caring local adopters</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                                    <ShieldCheck className="w-4 h-4" />
                                </span>
                                <span>Safe &amp; verified PawMart experience</span>
                            </div>
                        </div>
                    </div>

                    <p className="relative z-10 text-xs text-slate-400">
                        PawMart • Adoption &amp; Care
                    </p>
                </div>

                {/* Right Form Panel */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-base-content/60 hover:text-primary transition-colors w-fit mb-5 group"
                    >
                        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                        <span>Back to Home</span>
                    </Link>

                    <div className="mb-6">
                        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                            <span className="w-4 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
                            Account Access
                        </span>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-base-content tracking-tight">
                            Login to{' '}
                            <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                PawMart
                            </span>
                        </h1>
                        <p className="text-sm text-base-content/65 mt-1">
                            Enter your credentials to continue.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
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

                        {/* Password Field */}
                        <div className="form-control">
                            <div className="flex items-center justify-between py-1">
                                <label className="label-text text-sm font-semibold">Password</label>
                                <button
                                    type="button"
                                    onClick={hanldeforget}
                                    className="text-xs text-primary hover:underline font-semibold cursor-pointer"
                                >
                                    Forgot password?
                                </button>
                            </div>
                            <label className="input input-bordered rounded-xl flex items-center gap-2.5 w-full bg-base-100 focus-within:border-primary focus-within:outline-none">
                                <Lock className="w-4 h-4 text-primary shrink-0" />
                                <input
                                    name='password'
                                    type={showPassword ? "text" : "password"}
                                    className="grow text-sm"
                                    placeholder="Enter your password"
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
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group btn w-full bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold mt-2 disabled:opacity-70"
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Logging in...
                                </>
                            ) : (
                                <>
                                    <span>Login</span>
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                </>
                            )}
                        </button>

                        {/* Divider */}
                        <div className="divider text-xs text-base-content/50 my-3">OR</div>

                        {/* Google Sign In */}
                        <button
                            type="button"
                            onClick={SignInWithGoogle}
                            className="btn w-full bg-transparent border border-base-content/20 hover:border-primary hover:bg-primary/5 text-base-content rounded-xl shadow-none font-semibold flex items-center justify-center gap-2.5"
                        >
                            <FcGoogle className="text-xl" />
                            <span>Continue with Google</span>
                        </button>

                        {/* Sign Up Link */}
                        <p className="text-center text-sm text-base-content/70 pt-3">
                            Don&apos;t have an account?{' '}
                            <Link
                                className='text-primary font-semibold hover:underline'
                                to="/signup"
                            >
                                Create Account
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Login;
