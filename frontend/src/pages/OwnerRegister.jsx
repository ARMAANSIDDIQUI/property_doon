import React, { useState } from 'react';
import axios from 'axios';

const OwnerRegister = () => {
  const [formData, setFormData] = useState({
    title: '', category: 'flat', rent: '', location_hidden: '', 
    sharingType: 'single', furnishing: 'semi-furnished', description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Endpoint that will submit to "pending" status properties for admin review
      await axios.post('http://localhost:5000/api/admin/property', { ...formData, status: 'pending' });
      alert('Property details submitted successfully! Our team will contact you soon.');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit property.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto glass-card p-6 md:p-10">
      <h2 className="text-3xl font-bold mb-2">List Your Property</h2>
      <p className="text-gray-500 mb-8 max-w-xl">We handle the leads and student conversion. Just drop your property details below securely, and our admin team will contact you to negotiate and get you listed.</p>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className="block font-medium">Property Title <span className="text-gray-400 font-normal ml-2 text-sm">(e.g., Sunrise Girls Hostel)</span>
          <input type="text" className="input-field mt-1" required onChange={(e) => setFormData({...formData, title: e.target.value})} />
        </label>
        
        <div className="flex gap-4">
           <label className="flex-1 font-medium">Category
            <select className="input-field mt-1" onChange={(e) => setFormData({...formData, category: e.target.value})}>
              <option value="flat">Flat</option>
              <option value="pg">PG</option>
              <option value="hostel">Hostel</option>
            </select>
           </label>
           <label className="flex-1 font-medium">Expected Rent /mo
            <input type="number" className="input-field mt-1" required onChange={(e) => setFormData({...formData, rent: e.target.value})} />
           </label>
        </div>

        <label className="block font-medium">Exact Location / Address <span className="text-primary font-bold text-xs ml-2 uppercase">(Hidden from students)</span>
          <textarea className="input-field mt-1" rows="2" required onChange={(e) => setFormData({...formData, location_hidden: e.target.value})} placeholder="We only store this to verify and add distance radius details"></textarea>
        </label>
        
        <div className="flex gap-4">
           <label className="flex-1 font-medium">Sharing Type
            <select className="input-field mt-1" onChange={(e) => setFormData({...formData, sharingType: e.target.value})}>
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="triple">Triple</option>
            </select>
           </label>
           <label className="flex-1 font-medium">Furnishing
            <select className="input-field mt-1" onChange={(e) => setFormData({...formData, furnishing: e.target.value})}>
              <option value="furnished">Furnished</option>
              <option value="semi-furnished">Semi-Furnished</option>
              <option value="unfurnished">Unfurnished</option>
            </select>
           </label>
        </div>

        <label className="block font-medium">Media Upload (Images / Videos)
          <input type="file" multiple className="mt-2 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-opacity-90" />
        </label>

        <button type="submit" className="btn-primary mt-6 text-lg py-4">Submit Application</button>
      </form>
    </div>
  );
};

export default OwnerRegister;
