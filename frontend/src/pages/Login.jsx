import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', college: '', preferredArea: '', budget: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        const { data } = await axios.post('http://localhost:5000/api/auth/register', formData);
        dispatch(setCredentials(data));
        navigate('/');
      } else {
        // Mock Login for now (normally password login or Google Auth)
        alert('Google OAuth mapping will be handled here. Redirecting to home..');
        dispatch(setCredentials({ name: 'Student', email: formData.email || 'student@upes.ac.in', token: 'mock-token' }));
        navigate('/');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <div className="glass-card w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center mb-6">{isRegister ? 'Student Registration' : 'Student Login'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <>
              <input type="text" name="name" placeholder="Full Name" className="input-field" onChange={handleInputChange} required />
              <input type="number" name="phone" placeholder="Phone Number" className="input-field" onChange={handleInputChange} required />
              <input type="text" name="college" placeholder="College (e.g. UPES)" className="input-field" onChange={handleInputChange} />
              <input type="text" name="preferredArea" placeholder="Preferred Area" className="input-field" onChange={handleInputChange} />
              <input type="number" name="budget" placeholder="Max Budget per month" className="input-field" onChange={handleInputChange} />
            </>
          )}
          <input type="email" name="email" placeholder="Email Address" className="input-field" onChange={handleInputChange} required />
          {/* Note: Google Auth integration sits above this normally */}
          
          <button type="submit" className="btn-primary mt-2">
            {isRegister ? 'Create Account' : 'Continue with Email'}
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            {isRegister ? 'Already have an account?' : 'New student in town?'} 
            <button className="text-primary font-bold ml-2 underline" onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? 'Login' : 'Register'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
