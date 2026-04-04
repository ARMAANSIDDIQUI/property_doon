import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-10 py-12 md:py-20 max-w-6xl mx-auto">
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-800">
            Find the Best <br />
            <span className="text-primary italic">Student Stays</span> <br />
            in Dehradun
          </h1>
          <p className="text-xl text-gray-600 max-w-lg">
            Say goodbye to broker fees and shady PG owners. We vet every property, hide exact locations to prevent direct scams, and offer 100% refundable booking via UPI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
            <Link to="/properties" className="btn-primary text-lg px-8 py-4">Explore Stays</Link>
            <Link to="/contact" className="btn-secondary text-lg px-8 py-4 bg-white/50 border border-gray-200">Contact Us</Link>
          </div>
        </div>
        <div className="flex-1 mt-10 md:mt-0 relative w-full h-80 md:h-[500px]">
          {/* Aesthetic layout using our locally saved AI images */}
          <div className="absolute top-0 right-0 w-3/4 h-3/4 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10">
             <img src="/images/modern_hostel_room.png" alt="Modern Room" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 left-0 w-2/3 h-2/3 rounded-3xl overflow-hidden shadow-xl border-4 border-white z-20">
             <img src="/images/premium_student_villa.png" alt="Premium Villa" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Featured Banner */}
      <section className="bg-primary/10 rounded-3xl p-10 md:p-16 my-16 text-center max-w-5xl mx-auto border border-primary/20">
         <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Ready to move into a curated flat or PG?</h2>
         <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">We manually visit, verify, and document every property listed. Request details online to get the exact Google Maps location.</p>
         <Link to="/properties" className="btn-primary text-xl px-10 py-5 shadow-lg shadow-primary/30 hover:shadow-xl transition-all">Browse Real Listings</Link>
      </section>
    </div>
  );
};

export default Home;
