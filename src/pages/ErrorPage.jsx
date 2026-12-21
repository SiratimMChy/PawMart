import React from 'react';
import { useNavigate } from 'react-router';
import ErrorImg from '../assets/error-404.png'


const ErrorPage = () => {
     const navigate = useNavigate();
    return (
         <>
        <div className='min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-8 pb-20'>
          <img src={ErrorImg} alt="Page not found illustration" className='w-80 max-w-full mb-8'/> 
          <h1 className='font-bold text-3xl sm:text-4xl text-base-content'>Oops, page not found!</h1>
          <p className='text-[15px] mt-4 text-base-content/70 max-w-md'>The page you are looking for is not available or may have been moved.</p>
          <div className='flex items-center gap-3 mt-8'>
            <button onClick={() => navigate(-1)} className="btn btn-outline rounded-lg font-semibold">Go Back</button>
            <button onClick={() => navigate("/")} className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none rounded-lg font-semibold">Back to Home</button>
          </div>
        </div>
        </>
    );
};

export default ErrorPage;