import React, { useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading('Sending message...');
    try {
      await api.post('/contact', formData);
      toast.success('Message sent successfully! We will get back to you soon.', { id: loadingToast });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message.', { id: loadingToast });
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4 text-primary">Get In Touch</h1>
        <p className="text-lg text-gray-500">Have questions about a property or need help with booking? Drop us a line.</p>
      </div>

      <div className="glass-card p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input type="text" className="input-field" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" className="input-field" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea className="input-field" rows="5" required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
          </div>
          <button type="submit" className="btn-primary mt-2">Send Message</button>
        </form>
        {status && <p className="mt-4 text-center text-primary font-medium">{status}</p>}
      </div>
    </div>
  );
};

export default Contact;
