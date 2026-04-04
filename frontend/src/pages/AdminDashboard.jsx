import React, { useState } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('leads');

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Control Center</h1>
      
      <div className="flex gap-4 mb-8">
        <button onClick={() => setActiveTab('leads')} className={`px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'leads' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>Pending Leads</button>
        <button onClick={() => setActiveTab('owners')} className={`px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'owners' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>Owner Requests</button>
        <button onClick={() => setActiveTab('properties')} className={`px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'properties' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>Manage Catalog</button>
      </div>

      {activeTab === 'leads' && (
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4">Leads & Payment Verification</h2>
          <table className="w-full text-left">
             <thead className="bg-gray-50">
               <tr>
                 <th className="p-3">User</th>
                 <th className="p-3">Property</th>
                 <th className="p-3">Payment Proof</th>
                 <th className="p-3">Status</th>
                 <th className="p-3">Actions</th>
               </tr>
             </thead>
             <tbody>
               <tr className="border-t border-gray-100">
                 <td className="p-3 font-medium">Rahul Sharma</td>
                 <td className="p-3 text-secondary">Sunrise Hostel</td>
                 <td className="p-3"><a href="#" className="text-primary underline">View Cloudinary PDF</a></td>
                 <td className="p-3"><span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-sm font-bold">Pending</span></td>
                 <td className="p-3 flex gap-2">
                   <button className="bg-green-500 text-white px-3 py-1 rounded-md text-sm">Approve & Notify</button>
                   <button className="bg-red-500 text-white px-3 py-1 rounded-md text-sm">Reject</button>
                 </td>
               </tr>
             </tbody>
          </table>
        </div>
      )}

      {activeTab === 'owners' && (
        <div className="glass-card p-6">
           <h2 className="text-xl font-bold mb-4">Property Submissions (Hidden)</h2>
           <p className="text-gray-500 mb-4">Properties directly submitted by owners. Contact them, negotiate, and approve the listing to make it public.</p>
           {/* Table structure resembling the leads one */}
           <div className="p-4 border border-gray-100 rounded-xl">
             <h3 className="font-bold text-lg">Bhavani PG for Girls</h3>
             <p className="text-sm text-gray-500 mb-2">Hidden Address: Phase 2, Bidholi, Dehradun</p>
             <p className="text-primary font-semibold mb-3">Owner expected rent: ₹8000</p>
             <button className="btn-secondary text-sm">Review & Convert to Listing</button>
           </div>
        </div>
      )}

      {activeTab === 'properties' && (
        <div className="glass-card p-6">
           <div className="flex justify-between items-center mb-4">
             <h2 className="text-xl font-bold">Live Properties Hub</h2>
             <button className="btn-primary py-2 text-sm">+ Add New Property</button>
           </div>
           {/* Add properties list CRUD UI */}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
