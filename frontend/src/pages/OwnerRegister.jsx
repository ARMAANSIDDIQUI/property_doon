import React, { useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const OwnerRegister = () => {
  const [formData, setFormData] = useState({
    title: '', category: 'flat', rent: '', location_hidden: '', 
    sharingType: 'single', furnishing: 'semi-furnished', description: '',
    contactName: '', contactPhone: ''
  });
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const uploadFiles = async () => {
    const uploadedUrls = [];
    for (const file of files) {
      const data = new FormData();
      data.append('image', file);
      const res = await api.post('/upload', data);
      uploadedUrls.push(res.data.url);
    }
    return uploadedUrls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading('Submitting your property application...');
    setUploading(true);
    try {
      let mediaUrls = [];
      if (files.length > 0) {
        mediaUrls = await uploadFiles();
      }

      await api.post('/properties/submit', { 
        ...formData, 
        media: mediaUrls 
      });
      
      toast.success('Property details submitted successfully! Our team will contact you soon.', { id: loadingToast });
      // Reset form
      setFormData({
        title: '', category: 'flat', rent: '', location_hidden: '', 
        sharingType: 'single', furnishing: 'semi-furnished', description: '',
        contactName: '', contactPhone: ''
      });
      setFiles([]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit property.', { id: loadingToast });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto glass-card p-6 md:p-10">
      <h2 className="text-3xl font-bold mb-2">List Your Property</h2>
      <p className="text-gray-500 mb-8 max-w-xl">We handle the leads and student conversion. Drop your property details below, and our admin team will contact you to get you listed.</p>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className="block font-medium">Property Title
          <input type="text" className="input-field mt-1" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
        </label>
        
        <div className="flex gap-4">
           <label className="flex-1 font-medium">Category
            <select className="input-field mt-1" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
              <option value="flat">Flat</option>
              <option value="pg">PG</option>
              <option value="hostel">Hostel</option>
            </select>
           </label>
           <label className="flex-1 font-medium">Expected Rent /mo
            <input type="number" className="input-field mt-1" required value={formData.rent} onChange={(e) => setFormData({...formData, rent: e.target.value})} />
           </label>
        </div>

        <div className="flex gap-4">
           <label className="flex-1 font-medium">Contact Name
            <input type="text" className="input-field mt-1" required value={formData.contactName} onChange={(e) => setFormData({...formData, contactName: e.target.value})} placeholder="Your full name" />
           </label>
           <label className="flex-1 font-medium">Contact Phone
            <input type="tel" className="input-field mt-1" required value={formData.contactPhone} onChange={(e) => setFormData({...formData, contactPhone: e.target.value})} placeholder="Phone number" />
           </label>
        </div>

        <label className="block font-medium">Exact Location / Address
          <textarea className="input-field mt-1" rows="2" required value={formData.location_hidden} onChange={(e) => setFormData({...formData, location_hidden: e.target.value})} placeholder="Full address (hidden from students)"></textarea>
        </label>
        
        <div className="flex gap-4">
           <label className="flex-1 font-medium">Sharing Type
            <select className="input-field mt-1" value={formData.sharingType} onChange={(e) => setFormData({...formData, sharingType: e.target.value})}>
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="triple">Triple</option>
            </select>
           </label>
           <label className="flex-1 font-medium">Furnishing
            <select className="input-field mt-1" value={formData.furnishing} onChange={(e) => setFormData({...formData, furnishing: e.target.value})}>
              <option value="furnished">Furnished</option>
              <option value="semi-furnished">Semi-Furnished</option>
              <option value="unfurnished">Unfurnished</option>
            </select>
           </label>
        </div>

        <label className="block font-medium">Property Media
          <input type="file" multiple className="mt-2 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-opacity-90" onChange={handleFileChange} />
          {files.length > 0 && <p className="text-xs text-emerald-600 mt-2 font-bold">{files.length} files selected</p>}
        </label>

        <button type="submit" className="btn-primary mt-6 text-lg py-4 disabled:bg-gray-400" disabled={uploading}>
          {uploading ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
};

export default OwnerRegister;
