import api, { UPLOAD_URL } from '../utils/api';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const { userInfo } = useSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('leads');
  const [config, setConfig] = useState({ categories: [], sharingTypes: [], furnishings: [], colleges: [] });
  const [heroConfig, setHeroConfig] = useState(null);
  const [showAddProperty, setShowAddProperty] = useState(false);
  
  const [leads, setLeads] = useState([]);
  const [pendingProperties, setPendingProperties] = useState([]);
  const [catalog, setCatalog] = useState([]);
  const [editingProperty, setEditingProperty] = useState(null);
  const [newProperty, setNewProperty] = useState({ 
    title: '', rent: '', category: 'hostel', sharingType: 'single', 
    furnishing: 'semi-furnished', college: '', distance: '' 
  });

  useEffect(() => {
    // Fetch system configurations
    api.get('/config')
      .then(res => setConfig(res.data))
      .catch(err => console.error(err));

    // Fetch hero config
    api.get('/hero')
      .then(res => setHeroConfig(res.data))
      .catch(err => console.error(err));

    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [leadsRes, pendingRes, catalogRes] = await Promise.all([
        api.get('/admin/leads'),
        api.get('/admin/properties/pending'),
        api.get('/properties')
      ]);
      setLeads(leadsRes.data);
      setPendingProperties(pendingRes.data);
      setCatalog(catalogRes.data.properties);
    } catch (error) {
      toast.error("Failed to fetch dashboard data");
    }
  };

  const updateLeadStatus = async (id, status) => {
    const loadingToast = toast.loading(`Updating lead status...`);
    try {
      await api.patch(`/admin/lead/${id}/status`, { status });
      toast.success(`Lead ${status}`, { id: loadingToast });
      fetchDashboardData();
    } catch (error) {
      toast.error("Failed to update lead status", { id: loadingToast });
    }
  };

  const updatePropertyStatus = async (id, status) => {
    const loadingToast = toast.loading(`Updating property status...`);
    try {
      await api.patch(`/admin/property/${id}/status`, { status });
      toast.success(`Property ${status}`, { id: loadingToast });
      fetchDashboardData();
    } catch (error) {
      toast.error("Failed to update property status", { id: loadingToast });
    }
  };

  const handleUpdateProperty = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Updating property...");
    try {
      await api.put(`/admin/property/${editingProperty._id}`, editingProperty);
      toast.success("Property updated!", { id: loadingToast });
      setEditingProperty(null);
      fetchDashboardData();
    } catch (error) {
      toast.error("Failed to update property", { id: loadingToast });
    }
  };

  const handleCreateProperty = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Publishing property...");
    try {
      const propertyData = {
        ...newProperty,
        collegeDistances: newProperty.college ? [{ college: newProperty.college, distance: Number(newProperty.distance) }] : []
      };
      await api.post('/admin/property', propertyData);
      toast.success("Property published successfully!", { id: loadingToast });
      setShowAddProperty(false);
      fetchDashboardData();
    } catch (error) {
      toast.error("Failed to publish property", { id: loadingToast });
    }
  };

  const handleHeroFileUpload = async (index, file) => {
    const loadingToast = toast.loading("Uploading image...");
    const formData = new FormData();
    formData.append('image', file);
    try {
      const { data } = await api.post('/upload', formData);
      handleHeroUpdate(index, 'imageUrl', data.url);
      toast.success("Image uploaded!", { id: loadingToast });
    } catch (error) {
      toast.error("Failed to upload image", { id: loadingToast });
    }
  };

  const handleHeroUpdate = (index, field, value) => {
    const updatedImages = [...heroConfig.images];
    if (!updatedImages[index]) updatedImages[index] = {};
    updatedImages[index][field] = value;
    setHeroConfig({ ...heroConfig, images: updatedImages });
  };

  const saveHeroConfig = async () => {
    const loadingToast = toast.loading("Saving hero config...");
    try {
      await api.put('/hero', { images: heroConfig.images });
      toast.success('Hero config updated successfully!', { id: loadingToast });
    } catch (error) {
      toast.error('Failed to update hero config', { id: loadingToast });
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Control Center</h1>
      
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2 border-b border-gray-100">
        <button onClick={() => setActiveTab('leads')} className={`whitespace-nowrap px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'leads' ? 'bg-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Pending Leads ({leads.length})</button>
        <button onClick={() => setActiveTab('owners')} className={`whitespace-nowrap px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'owners' ? 'bg-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Owner Requests ({pendingProperties.length})</button>
        <button onClick={() => setActiveTab('properties')} className={`whitespace-nowrap px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'properties' ? 'bg-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Manage Catalog ({catalog.length})</button>
        <button onClick={() => setActiveTab('hero')} className={`whitespace-nowrap px-6 py-2 rounded-xl transition-all font-semibold ${activeTab === 'hero' ? 'bg-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Hero Images</button>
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
                 {leads.map(lead => (
                   <tr key={lead._id} className="border-t border-gray-100">
                     <td className="p-4">
                        <p className="font-medium text-gray-900">{lead.userId?.name}</p>
                        <p className="text-xs text-gray-500">{lead.userId?.phone}</p>
                     </td>
                     <td className="p-4 font-bold text-primary">{lead.propertyId?.title}</td>
                     <td className="p-4">
                        <a href={lead.paymentProof} target="_blank" rel="noreferrer" className="font-semibold text-emerald-600 hover:underline">View Receipt</a>
                     </td>
                     <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${lead.status === 'verified' ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
                          {lead.status}
                        </span>
                     </td>
                     <td className="p-4 flex gap-2">
                       {lead.status === 'pending' && (
                         <>
                           <button onClick={() => updateLeadStatus(lead._id, 'verified')} className="bg-primary hover:bg-opacity-90 transition text-white px-4 py-1.5 rounded-lg text-sm font-bold">Verify</button>
                           <button onClick={() => updateLeadStatus(lead._id, 'rejected')} className="bg-red-50 text-red-500 hover:bg-red-100 transition px-4 py-1.5 rounded-lg text-sm font-bold">Reject</button>
                         </>
                       )}
                     </td>
                   </tr>
                 ))}
                 {leads.length === 0 && <tr><td colSpan="5" className="p-10 text-center text-gray-400 font-bold">No leads found</td></tr>}
               </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'owners' && (
        <div className="glass-card p-6">
           <h2 className="text-xl font-bold mb-2">Property Submissions</h2>
           <p className="text-gray-500 mb-6">Review owner submissions, contact them, and enrich data before approving.</p>
           
           <div className="flex flex-col gap-6">
             {pendingProperties.map(prop => (
               <div key={prop._id} className="p-6 border border-gray-100 bg-white rounded-3xl shadow-sm hover:shadow-md transition">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <h3 className="font-bold text-2xl text-gray-900">{prop.title}</h3>
                     <p className="text-sm font-medium text-primary mt-1">Contact: {prop.contactName} ({prop.contactPhone})</p>
                     <p className="text-sm text-gray-500 mt-1">Address: {prop.location_hidden}</p>
                   </div>
                   <div className="text-right">
                      <span className="bg-emerald-50 text-emerald-600 font-black px-4 py-1.5 rounded-xl block mb-2 text-lg">₹{prop.rent}</span>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{prop.category} • {prop.sharingType}</span>
                   </div>
                 </div>

                 {editingProperty?._id === prop._id ? (
                    <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-300 mt-4">
                        <h4 className="font-bold mb-4">Enrich Data (Add College Proximity)</h4>
                        <div className="flex gap-4 items-end mb-4">
                            <label className="flex-1">
                                <span className="text-xs font-bold text-gray-500 mb-2 block">College</span>
                                <select className="input-field w-full" value={editingProperty.college || ''} onChange={(e) => setEditingProperty({...editingProperty, college: e.target.value})}>
                                    <option value="">-- Select --</option>
                                    {config.colleges?.map((c, i) => <option key={i} value={c}>{c}</option>)}
                                </select>
                            </label>
                            <label className="w-32">
                                <span className="text-xs font-bold text-gray-500 mb-2 block">Dist (km)</span>
                                <input type="number" step="0.1" className="input-field w-full" value={editingProperty.distance || ''} onChange={(e) => setEditingProperty({...editingProperty, distance: e.target.value})} />
                            </label>
                            <button onClick={handleUpdateProperty} className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm">Save Changes</button>
                            <button onClick={() => setEditingProperty(null)} className="text-gray-400 font-bold px-4">Cancel</button>
                        </div>
                    </div>
                 ) : (
                    <div className="flex gap-3 mt-6">
                      <button onClick={() => updatePropertyStatus(prop._id, 'approved')} className="bg-primary text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all">Approve Listing</button>
                      <button onClick={() => setEditingProperty(prop)} className="bg-white border border-gray-200 text-gray-700 px-8 py-3 rounded-2xl font-bold text-sm hover:bg-gray-50 transition-all">Enrich / Edit</button>
                      <button onClick={() => updatePropertyStatus(prop._id, 'rejected')} className="bg-red-50 text-red-500 px-8 py-3 rounded-2xl font-bold text-sm hover:bg-red-100 transition-all ml-auto">Reject</button>
                    </div>
                 )}
               </div>
             ))}
             {pendingProperties.length === 0 && <p className="p-10 text-center text-gray-400 font-bold bg-gray-50 rounded-2xl">No pending owner requests</p>}
           </div>
        </div>
      )}

      {activeTab === 'properties' && (
        <div className="glass-card p-6">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-xl font-bold">Live Properties Hub ({catalog.length})</h2>
             <button onClick={() => setShowAddProperty(!showAddProperty)} className="btn-primary py-2 px-5 text-sm">
               {showAddProperty ? 'Cancel' : '+ Add New Property'}
             </button>
           </div>
           
           {showAddProperty && (
             <form onSubmit={handleCreateProperty} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8 max-w-3xl">
               <h3 className="text-lg font-bold mb-6 text-gray-800">Publish New Listing</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                 <label className="block">
                   <span className="text-sm font-bold text-gray-600 mb-2 block">Property Name</span>
                   <input type="text" className="input-field w-full" required value={newProperty.title} onChange={(e) => setNewProperty({...newProperty, title: e.target.value})} />
                 </label>
                 <label className="block">
                   <span className="text-sm font-bold text-gray-600 mb-2 block">Rent Amount</span>
                   <input type="number" className="input-field w-full" required value={newProperty.rent} onChange={(e) => setNewProperty({...newProperty, rent: e.target.value})} />
                 </label>
               </div>
               
               <div className="bg-white p-5 rounded-xl border border-gray-200 mt-4">
                 <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">College Proximity Assignment</h4>
                 <div className="flex flex-col md:flex-row gap-4 items-end">
                   <label className="flex-1">
                     <span className="text-xs font-bold text-gray-500 mb-2 block">Select College</span>
                     <select className="input-field w-full" value={newProperty.college} onChange={(e) => setNewProperty({...newProperty, college: e.target.value})}>
                       <option value="">-- Choose College --</option>
                       {config.colleges?.map((c, i) => <option key={i} value={c}>{c}</option>)}
                     </select>
                   </label>
                   <label className="w-full md:w-32">
                     <span className="text-xs font-bold text-gray-500 mb-2 block">Distance (Km)</span>
                     <input type="number" step="0.1" className="input-field w-full" value={newProperty.distance} onChange={(e) => setNewProperty({...newProperty, distance: e.target.value})} />
                   </label>
                 </div>
               </div>
               
               <button type="submit" className="btn-primary w-full mt-6 py-4 text-lg">Publish Listing to App</button>
             </form>
           )}

           {!showAddProperty && (
             <div className="grid grid-cols-1 gap-4">
               {catalog.map(prop => (
                 <div key={prop._id} className="flex justify-between items-center p-4 bg-white border border-gray-100 rounded-xl">
                   <div>
                     <p className="font-bold">{prop.title}</p>
                     <p className="text-xs text-gray-500">{prop.category} • {prop.sharingType}</p>
                   </div>
                   <p className="font-bold text-primary">₹{prop.rent}</p>
                 </div>
               ))}
             </div>
           )}
        </div>
      )}

      {activeTab === 'hero' && heroConfig && (
        <div className="glass-card p-6">
          <div className="flex justify-between items-center mb-6">
             <h2 className="text-xl font-bold">Manage Dynamic Hero Images</h2>
             <button onClick={saveHeroConfig} className="btn-primary py-2 px-5 text-sm">Save Changes</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {heroConfig.images.map((img, i) => (
               <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                 <h3 className="font-bold text-gray-900 mb-4">{i === 0 ? 'Primary Image' : 'Secondary Image'}</h3>
                 
                 <div className="mb-4 aspect-video rounded-xl overflow-hidden bg-gray-200 border border-gray-200">
                    <img 
                      src={img.imageUrl?.startsWith('http') ? img.imageUrl : `${UPLOAD_URL}/${img.imageUrl}`} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                 </div>

                 <label className="block mb-3">
                   <span className="text-xs font-bold text-gray-500 mb-1 block">Update Image</span>
                   <input 
                     type="file" 
                     className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                     onChange={(e) => handleHeroFileUpload(i, e.target.files[0])}
                   />
                 </label>

                 <label className="block mb-3">
                   <span className="text-xs font-bold text-gray-500 mb-1 block">Main Title</span>
                   <input type="text" className="input-field w-full text-sm" value={img.title || ''} onChange={(e) => handleHeroUpdate(i, 'title', e.target.value)} placeholder="e.g. Premium Collection" />
                 </label>
                 <label className="block mb-3">
                   <span className="text-xs font-bold text-gray-500 mb-1 block">Subtitle / Region</span>
                   <input type="text" className="input-field w-full text-sm" value={img.subtitle || ''} onChange={(e) => handleHeroUpdate(i, 'subtitle', e.target.value)} placeholder="e.g. Graphic Era Region" />
                 </label>
                 <div className="grid grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-xs font-bold text-gray-500 mb-1 block">Badge Text</span>
                      <input type="text" className="input-field w-full text-sm" value={img.badgeText || ''} onChange={(e) => handleHeroUpdate(i, 'badgeText', e.target.value)} placeholder="e.g. Available" />
                    </label>
                    <label className="block">
                      <span className="text-xs font-bold text-gray-500 mb-1 block">Target Link</span>
                      <input type="text" className="input-field w-full text-sm" value={img.link || ''} onChange={(e) => handleHeroUpdate(i, 'link', e.target.value)} placeholder="/properties?college=UPES" />
                    </label>
                 </div>
               </div>
             ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
