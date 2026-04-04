import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaLock, FaHome } from 'react-icons/fa';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 md:py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-primary text-center">About StudentStays</h1>
      <div className="glass-card p-8 md:p-12">
        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          Finding a good hostel, PG, or flat near your college shouldn't be stressful. We started StudentStays in Dehradun to seamlessly connect students with verified, high-quality accommodations. We verify properties so you don't have to worry about scams or poor living conditions.
        </p>

        <h2 className="text-2xl font-bold mb-4">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-8 text-center">
          <div className="p-4 bg-gray-50 rounded-xl">
            <div className="text-4xl mb-2 flex justify-center text-primary"><FaSearch /></div>
            <h3 className="font-bold text-lg mb-2">Discover</h3>
            <p className="text-gray-500 text-sm">Browse verified properties near your college campus.</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <div className="text-4xl mb-2 flex justify-center text-primary"><FaLock /></div>
            <h3 className="font-bold text-lg mb-2">Secure</h3>
            <p className="text-gray-500 text-sm">Request details & use our secure offline payment to lock your choice.</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <div className="text-4xl mb-2 flex justify-center text-primary"><FaHome /></div>
            <h3 className="font-bold text-lg mb-2">Settle In</h3>
            <p className="text-gray-500 text-sm">Move into your verified student home hassle-free.</p>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link to="/properties" className="btn-primary inline-block">Find a Stay Now</Link>
        </div>
      </div>
    </div>
  );
};

export default About;
