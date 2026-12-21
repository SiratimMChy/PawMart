import { sendPasswordResetEmail } from 'firebase/auth';
import React from 'react';
import { toast } from 'react-toastify';
import auth from '../firebase/firebase.config';
import { useParams } from 'react-router';

const ForgetPassword = () => {
    const { email } = useParams();
    const handleSubmit = (e) => {
        e.preventDefault();
        const femail = e.target.email.value;
        sendPasswordResetEmail(auth, femail)
            .then(() => {
                toast.success('Password reset email sent! Please check your inbox.');
                window.open('https://mail.google.com/mail/u/0/');
            })
            .catch((error) => { toast.error(error.message); });
    }
    return (
        <div className='min-h-[70vh] flex items-center justify-center px-4 py-12 bg-base-200'>
            <title>Reset Password</title>
            <form onSubmit={handleSubmit} className="w-full max-w-sm bg-base-100 border border-base-content/10 rounded-2xl shadow-xl p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-base-content text-center">Reset Password</h2>
                <p className="text-sm text-base-content/70 text-center">Enter your email to receive a password reset link.</p>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold">Email Address</span>
                    </label>
                    <input defaultValue={email} name='email' type="email" className="input input-bordered w-full" placeholder="Enter Your Email" required />
                </div>
                <button className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none font-semibold w-full" type="submit">Send Reset Link</button>
            </form>
        </div>
    );
};

export default ForgetPassword;