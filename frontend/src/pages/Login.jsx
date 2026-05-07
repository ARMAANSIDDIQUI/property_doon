import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', college: '', preferredArea: '', budget: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleGoogleSuccess = async (credentialResponse) => {
    const loadingToast = toast.loading('Authenticating...');
    try {
      const { data } = await api.post('/auth/google', {
        credential: credentialResponse.credential
      });
      dispatch(setCredentials(data));
      toast.success(`Welcome back, ${data.name}!`, { id: loadingToast });
      navigate('/');
    } catch (error) {
      toast.error('Google Authentication Failed', { id: loadingToast });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading(isRegister ? 'Creating account...' : 'Logging in...');
    try {
      if (isRegister) {
        const { data } = await api.post('/auth/register', formData);
        dispatch(setCredentials(data));
        toast.success('Account created successfully!', { id: loadingToast });
        navigate('/');
      } else {
        toast.error('Please use Google Login to continue.', { id: loadingToast });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed', { id: loadingToast });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <div className="glass-card w-full max-w-md p-8 animate-in fade-in zoom-in duration-500">
        <h2 className="text-3xl font-black text-center mb-6 tracking-tight text-gray-900">
          {isRegister ? 'Join StudentStays' : 'Welcome Back'}
        </h2>
        
        <div className="flex flex-col items-center mb-8">
           <GoogleLogin 
             onSuccess={handleGoogleSuccess} 
             onError={() => toast.error('Google login failed')}
             theme="filled_blue"
             shape="pill"
             width="100%"
           />
           <div className="flex items-center w-full my-6">
             <div className="flex-1 h-[1px] bg-gray-200"></div>
             <span className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">or email</span>
             <div className="flex-1 h-[1px] bg-gray-200"></div>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <div className="grid grid-cols-1 gap-4">
              <input type="text" name="name" placeholder="Full Name" className="input-field" onChange={handleInputChange} required />
              <input type="number" name="phone" placeholder="Phone Number" className="input-field" onChange={handleInputChange} required />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" name="college" placeholder="College" className="input-field" onChange={handleInputChange} />
                <input type="number" name="budget" placeholder="Max Budget" className="input-field" onChange={handleInputChange} />
              </div>
              <input type="text" name="preferredArea" placeholder="Preferred Area" className="input-field" onChange={handleInputChange} />
            </div>
          )}
          <input type="email" name="email" placeholder="Email Address" className="input-field" onChange={handleInputChange} required />
          
          <button type="submit" className="btn-primary mt-2 group relative overflow-hidden">
            <span className="relative z-10">{isRegister ? 'Create Account' : 'Continue with Email'}</span>
            <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </form>
        
        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-gray-500 text-sm font-medium">
            {isRegister ? 'Already part of the tribe?' : 'New student in town?'} 
            <button className="text-primary font-bold ml-2 hover:underline" onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? 'Sign In' : 'Join Now'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
