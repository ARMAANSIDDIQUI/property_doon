import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('leads');
  const [config, setConfig] = useState({ categories: [], sharingTypes: [], furnishings: [], colleges: [] });
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [newProperty, setNewProperty] = useState({ college: '', distance: '' });

  useEffect(() => {
    // Fetch system configurations (categories, colleges, etc.)
    axios.get('http://localhost:5000/api/config')
      .then(res => setConfig(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Control Center</h1>
      
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2 border-b border-gray-100">
        <button onClick={() => setActiveTab('leads')} className={`whitespace-nowrap px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'leads' ? 'bg-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Pending Leads</button>
        <button onClick={() => setActiveTab('owners')} className={`whitespace-nowrap px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'owners' ? 'bg-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Owner Requests</button>
        <button onClick={() => setActiveTab('properties')} className={`whitespace-nowrap px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'properties' ? 'bg-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Manage Catalog</button>
      </div>

      {activeTab === 'leads' && (
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4">Leads & Payment Verification</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[700px]">
               <thead className="bg-gray-50 text-gray-500 text-sm tracking-wider uppercase">
                 <tr>
                   <th className="p-4 font-bold">User</th>
                   <th className="p-4 font-bold">Property</th>
                   <th className="p-4 font-bold">Payment Proof</th>
                   <th className="p-4 font-bold">Status</th>
                   <th className="p-4 font-bold">Actions</th>
                 </tr>
               </thead>
               <tbody>
                 <tr className="border-t border-gray-100">
                   <td className="p-4 font-medium text-gray-900">Rahul Sharma</td>
                   <td className="p-4 font-bold text-primary">Sunrise Hostel</td>
                   <td className="p-4"><a href="#" className="font-semibold text-emerald-600 hover:underline">View Receipt PDF</a></td>
                   <td className="p-4"><span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Pending</span></td>
                   <td className="p-4 flex gap-2">
                     <button className="bg-primary hover:bg-opacity-90 transition text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-md shadow-emerald-500/20">Approve</button>
                     <button className="bg-red-50 text-red-500 hover:bg-red-100 transition px-4 py-1.5 rounded-lg text-sm font-bold">Reject</button>
                   </td>
                 </tr>
               </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'owners' && (
        <div className="glass-card p-6">
           <h2 className="text-xl font-bold mb-2">Property Submissions (Hidden)</h2>
           <p className="text-gray-500 mb-6">Properties directly submitted by owners. Contact them, negotiate, and assign proximity logic (colleges & distance) before making it public.</p>
           
           <div className="p-5 border border-gray-100 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
             <div className="flex justify-between items-start mb-4">
               <div>
                 <h3 className="font-bold text-xl text-gray-900">Bhavani PG for Girls</h3>
                 <p className="text-sm font-medium text-gray-400 mt-1">Hidden Address: Phase 2, Bidholi, Dehradun</p>
               </div>
               <span className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-lg">₹8,000 /mo</span>
             </div>
             <button onClick={() => {setActiveTab('properties'); setShowAddProperty(true);}} className="btn-secondary text-sm">Review & Convert to Listing</button>
           </div>
        </div>
      )}

      {activeTab === 'properties' && (
        <div className="glass-card p-6">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-xl font-bold">Live Properties Hub</h2>
             <button onClick={() => setShowAddProperty(!showAddProperty)} className="btn-primary py-2 px-5 text-sm">
               {showAddProperty ? 'Cancel' : '+ Add New Property'}
             </button>
           </div>
           
           {showAddProperty && (
             <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8 max-w-3xl">
               <h3 className="text-lg font-bold mb-6 text-gray-800">Add / Review Listing Data</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                 <label className="block">
                   <span className="text-sm font-bold text-gray-600 mb-2 block">Property Name</span>
                   <input type="text" className="input-field w-full" placeholder="e.g. Sunrise Hostel" />
                 </label>
                 <label className="block">
                   <span className="text-sm font-bold text-gray-600 mb-2 block">Expected Rent</span>
                   <input type="number" className="input-field w-full" placeholder="e.g. 5000" />
                 </label>
               </div>
               
               <div className="bg-white p-5 rounded-xl border border-gray-200 mt-4">
                 <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">College Proximity Assignment</h4>
                 <div className="flex flex-col md:flex-row gap-4 items-end">
                   <label className="flex-1">
                     <span className="text-xs font-bold text-gray-500 mb-2 block">Select Dynamically Mapped College</span>
                     <select 
                        className="input-field w-full"
                        value={newProperty.college}
                        onChange={(e) => setNewProperty({...newProperty, college: e.target.value})}
                     >
                       <option value="">-- Choose College --</option>
                       {config.colleges?.map((c, i) => <option key={i} value={c}>{c}</option>)}
                     </select>
                   </label>
                   <label className="w-full md:w-32">
                     <span className="text-xs font-bold text-gray-500 mb-2 block">Distance (Km)</span>
                     <input 
                        type="number" 
                        step="0.1"
                        className="input-field w-full" 
                        placeholder="e.g. 1.2"
                        value={newProperty.distance}
                        onChange={(e) => setNewProperty({...newProperty, distance: e.target.value})}
                     />
                   </label>
                   <button className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 font-bold px-5 py-3 rounded-xl transition">
                     Add Tag
                   </button>
                 </div>
               </div>
               
               <button className="btn-primary w-full mt-6 py-4 text-lg">Publish Listing to App</button>
             </div>
           )}

           {!showAddProperty && (
             <p className="text-gray-500">Your live properties will appear here. Admins can edit details and assign proximities at any time.</p>
           )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
