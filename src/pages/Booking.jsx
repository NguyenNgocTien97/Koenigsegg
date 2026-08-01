import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createBooking, getCurrentUser } from '../core/neonClient';

export default function Booking() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
        interestedModel: location.state?.model || '',
        preferredDate: '',
        message: ''
    });
    
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (currentUser?.email) {
            setFormData(prev => ({ ...prev, email: currentUser.email }));
        }
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'loading', message: 'Submitting your request...' });
        setLoading(true);
        
        try {
            await createBooking(
                formData.fullName, 
                formData.email, 
                formData.phoneNumber, 
                formData.preferredDate, 
                formData.message, 
                formData.interestedModel || location.state?.carId || null
            );
            setStatus({ type: 'success', message: 'Thank you. A Koenigsegg concierge will contact you shortly.' });
            setTimeout(() => navigate('/'), 3000);
        } catch (error) {
            setStatus({ type: 'error', message: 'Error submitting booking request. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white pt-32 pb-24 px-6">
            <div className="max-w-3xl mx-auto bg-neutral-950 border border-neutral-800 p-8 md:p-14 rounded-2xl shadow-2xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extralight tracking-[0.25em] uppercase mb-4">
                        Book a Viewing
                    </h2>
                    <p className="text-neutral-400 text-sm tracking-wider font-light uppercase">
                        Experience Swedish Hypercar Engineering Firsthand
                    </p>
                </div>
                
                {status.message && (
                    <div className={`mb-8 p-4 rounded-lg text-sm text-center tracking-wide ${
                        status.type === 'success' ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800' :
                        status.type === 'error' ? 'bg-red-950/80 text-red-300 border border-red-800' :
                        'bg-neutral-900 text-neutral-300'
                    }`}>
                        {status.message}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                                Full Name
                            </label>
                            <input 
                                type="text" 
                                name="fullName" 
                                value={formData.fullName} 
                                onChange={handleChange} 
                                placeholder="John Doe" 
                                required 
                                className="w-full bg-transparent border-b border-neutral-700 py-3 text-base text-white focus:outline-none focus:border-white transition-colors duration-200"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                                Phone Number
                            </label>
                            <input 
                                type="tel" 
                                name="phoneNumber" 
                                value={formData.phoneNumber} 
                                onChange={handleChange} 
                                placeholder="+1 (555) 000-0000" 
                                required 
                                className="w-full bg-transparent border-b border-neutral-700 py-3 text-base text-white focus:outline-none focus:border-white transition-colors duration-200"
                            />
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                                Email Address
                            </label>
                            <input 
                                type="email" 
                                name="email" 
                                value={formData.email} 
                                onChange={handleChange} 
                                placeholder="john@example.com" 
                                required 
                                className="w-full bg-transparent border-b border-neutral-700 py-3 text-base text-white focus:outline-none focus:border-white transition-colors duration-200"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                                Interested Model
                            </label>
                            <select 
                                name="interestedModel" 
                                value={formData.interestedModel} 
                                onChange={handleChange} 
                                required 
                                className="w-full bg-neutral-950 border-b border-neutral-700 py-3 text-base text-white focus:outline-none focus:border-white transition-colors duration-200"
                            >
                                <option value="" disabled>Select Model</option>
                                <option value="Gemera">Gemera</option>
                                <option value="Jesko Attack">Jesko Attack</option>
                                <option value="Jesko Absolut">Jesko Absolut</option>
                                <option value="CC850">CC850</option>
                                {location.state?.model && !['Gemera', 'Jesko Attack', 'Jesko Absolut', 'CC850'].includes(location.state.model) && (
                                    <option value={location.state.model}>{location.state.model}</option>
                                )}
                            </select>
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                            Preferred Date
                        </label>
                        <input 
                            type="date" 
                            name="preferredDate" 
                            value={formData.preferredDate} 
                            onChange={handleChange} 
                            required 
                            className="w-full bg-transparent border-b border-neutral-700 py-3 text-base text-white focus:outline-none focus:border-white transition-colors duration-200"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                            Special Requests / Message
                        </label>
                        <textarea 
                            name="message" 
                            rows="3" 
                            value={formData.message} 
                            onChange={handleChange} 
                            placeholder="Share any details or requests..." 
                            className="w-full bg-transparent border-b border-neutral-700 py-3 text-base text-white focus:outline-none focus:border-white transition-colors duration-200 resize-none"
                        />
                    </div>
                    
                    <div className="pt-4 text-center">
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full md:w-auto px-12 py-4 bg-white text-black text-xs font-semibold uppercase tracking-[0.25em] rounded hover:bg-neutral-200 transition-colors duration-200 disabled:opacity-50"
                        >
                            {loading ? 'Submitting...' : 'Submit Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
