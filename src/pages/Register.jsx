import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../firebase/firebase.config';
import { FcGoogle } from 'react-icons/fc';
import { toast } from 'react-toastify';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import PhotoUploadInput from '../component/PhotoUploadInput';

const Register = () => {
    const { registrationWithEmailAndPassword, setUser, handleSignupWithGoogle } = useContext(AuthContext);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [photoUrl, setPhotoUrl] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const name = e.target.name.value;

        const uppercase = /[A-Z]/;
        const lowercase = /[a-z]/;

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters long.');
            return;
        }
        if (!uppercase.test(password)) {
            toast.error('Password must contain at least one uppercase letter.');
            return;
        }
        if (!lowercase.test(password)) {
            toast.error('Password must contain at least one lowercase letter.');
            return;
        }

        setIsLoading(true);
        registrationWithEmailAndPassword(email, password)
            .then((userCredential) => {
                const avatarKey = userCredential.user?.uid ? `pawmart_avatar_${userCredential.user.uid}` : null;
                const profilePayload =
                    photoUrl && photoUrl.length <= 1800
                        ? { displayName: name, photoURL: photoUrl }
                        : { displayName: name };
                return updateProfile(auth.currentUser, profilePayload).then(() => {
                    if (avatarKey && photoUrl && photoUrl.length > 1800) {
                        localStorage.setItem(avatarKey, photoUrl);
                    }
                    setUser({ ...userCredential.user, displayName: name, photoURL: photoUrl || userCredential.user?.photoURL });
                    toast.success('Registration successful!');
                    navigate('/login');
                });
            })
            .catch(error => {
                toast.error(error.message);
                console.error(error);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }

    const SignUpWithGoogle = () => {
        handleSignupWithGoogle()
            .then(result => {
                const user = result.user;
                setUser(user);
                toast.success('Google signup successful!');
                navigate('/');
            })
            .catch(error => {
                toast.error(error.message);
                console.error(error);
            });
    }

    return (
        <div className='flex items-center justify-center min-h-[calc(100vh-5rem)] px-4 py-10 bg-base-200'>
            <title>Registration</title>
            
            <div className="w-full max-w-md">
                {/* Card Container */}
                <div className="bg-base-100 rounded-2xl shadow-2xl border border-base-content/10 overflow-hidden">
                    {/* Header with Gradient */}
                    <div className="bg-linear-to-r from-blue-600 to-cyan-600 px-8 py-4 text-center">
                        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
                        <p className="text-white/90 text-sm">Join PawMart today!</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-8 space-y-4">
                        {/* Name Field */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold flex items-center gap-2">
                                    <User className="w-4 h-4 text-blue-600" />
                                    Full Name
                                </span>
                            </label>
                            <input 
                                name='name' 
                                type="text" 
                                className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" 
                                placeholder="Enter your full name" 
                                required 
                            />
                        </div>

                        {/* Email Field */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-blue-600" />
                                    Email Address
                                </span>
                            </label>
                            <input 
                                name='email' 
                                type="email" 
                                className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" 
                                placeholder="Enter your email" 
                                required 
                            />
                        </div>

                        {/* Attach Photo Field */}
                        <PhotoUploadInput
                            label="Attach Photo"
                            value={photoUrl}
                            onChange={setPhotoUrl}
                            maxDimension={256}
                        />

                        {/* Password Field */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold flex items-center gap-2">
                                    <Lock className="w-4 h-4 text-blue-600" />
                                    Password
                                </span>
                            </label>
                            <div className="relative">
                                <input 
                                    name='password' 
                                    type={showPassword ? "text" : "password"} 
                                    className="input input-bordered w-full pr-10 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" 
                                    placeholder="Create a strong password" 
                                    required 
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            <label className="label">
                                <span className="label-text-alt text-xs text-base-content/60">
                                    Must be 6+ characters with uppercase & lowercase
                                </span>
                            </label>
                        </div>

                        {/* Register Button */}
                        <button 
                            className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold w-full border-none shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-70" 
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Creating account...
                                </>
                            ) : 'Register'}
                        </button>

                        {/* Divider */}
                        <div className="divider text-sm text-base-content/60">OR</div>

                        {/* Google Sign Up */}
                        <button 
                            onClick={SignUpWithGoogle} 
                            type="button" 
                            className="btn btn-outline w-full hover:bg-base-200 border-2 hover:border-blue-600 transition-all duration-300 flex items-center justify-center gap-2 group"
                        >
                            <FcGoogle className="text-2xl group-hover:scale-110 transition-transform" />
                            <span className="font-semibold">Continue with Google</span>
                        </button>

                        {/* Login Link */}
                        <div className="text-center pt-4 border-t border-base-content/10">
                            <p className="text-sm text-base-content/70">
                                Already have an account?{' '}
                                <Link 
                                    className='text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-all' 
                                    to="/login"
                                >
                                    Login Now
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;