import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { insertCar, getCurrentUser, fetchCars, deleteCar } from '../core/neonClient';
import { Plus, X, Upload, Edit, Trash2 } from 'lucide-react';

export default function AddCar() {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const user = getCurrentUser();
        if (!user) {
            navigate('/auth', { state: { from: location } });
        }
    }, [navigate, location]);

    const [formData, setFormData] = useState({
        model: '',
        year: '',
        color: '',
        engine: '',
        price: '',
        description: '',
        stock: 1
    });
    
    // Manage array of image URLs
    const [imageUrls, setImageUrls] = useState(['']);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [cars, setCars] = useState([]);

    const loadCars = async () => {
        const data = await fetchCars();
        setCars(data);
    };

    useEffect(() => {
        loadCars();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this megacar?')) {
            try {
                await deleteCar(id);
                loadCars();
            } catch (err) {
                alert(err.message || 'Failed to delete car');
            }
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        
        let formattedValue = value;
        if (name === 'price') {
            const numericValue = value.replace(/\D/g, '');
            if (numericValue) {
                formattedValue = Number(numericValue).toLocaleString('en-US');
            } else {
                formattedValue = '';
            }
        }

        setFormData(prev => ({
            ...prev,
            [name]: formattedValue
        }));
    };

    const handleImageUrlChange = (index, value) => {
        const newUrls = [...imageUrls];
        newUrls[index] = value;
        setImageUrls(newUrls);
    };

    const addImageUrlField = () => {
        setImageUrls([...imageUrls, '']);
    };

    const removeImageUrlField = (index) => {
        const newUrls = imageUrls.filter((_, i) => i !== index);
        setImageUrls(newUrls);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // Filter out empty URLs
            const filteredUrls = imageUrls.filter(url => url.trim() !== '');
            
            const carData = {
                ...formData,
                year: parseInt(formData.year) || null,
                stock: parseInt(formData.stock) || 1,
                image_urls: filteredUrls
            };
            
            await insertCar(carData);
            setSuccess('Car added successfully!');
            loadCars(); // refresh the list
            
            // Reset form
            setFormData({
                model: '',
                year: '',
                color: '',
                engine: '',
                price: '',
                description: '',
                stock: 1
            });
            setImageUrls(['']);
            
            // Clear success message after 3 seconds, allow adding more cars
            setTimeout(() => {
                setSuccess('');
            }, 3000);
            
        } catch (err) {
            setError(err.message || 'Failed to add car. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-16 px-4 md:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-light tracking-wider mb-4 uppercase">Add New Megacar</h1>
                    <div className="w-24 h-1 bg-yellow-600 mb-6"></div>
                    <p className="text-gray-400">Enter the details to list a new Koenigsegg in the database.</p>
                </div>

                {error && (
                    <div className="bg-red-900/50 border border-red-500 text-red-200 px-6 py-4 rounded mb-8">
                        {error}
                    </div>
                )}
                
                {success && (
                    <div className="bg-green-900/50 border border-green-500 text-green-200 px-6 py-4 rounded mb-8">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8 bg-[#111] p-8 md:p-12 rounded border border-gray-800">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Model Name *</label>
                            <input
                                type="text"
                                name="model"
                                required
                                value={formData.model}
                                onChange={handleInputChange}
                                className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                                placeholder="e.g. Jesko Absolut"
                            />
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Production Year</label>
                            <input
                                type="number"
                                name="year"
                                value={formData.year}
                                onChange={handleInputChange}
                                className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                                placeholder="e.g. 2024"
                            />
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Color</label>
                            <input
                                type="text"
                                name="color"
                                value={formData.color}
                                onChange={handleInputChange}
                                className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                                placeholder="e.g. Imperial Blue"
                            />
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Engine</label>
                            <input
                                type="text"
                                name="engine"
                                value={formData.engine}
                                onChange={handleInputChange}
                                className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                                placeholder="e.g. 5.0L Twin-Turbo V8"
                            />
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Price</label>
                            <input
                                type="text"
                                name="price"
                                value={formData.price}
                                onChange={handleInputChange}
                                className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                                placeholder="e.g. 3,000,000"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows={4}
                                className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                                placeholder="Enter detailed description of the car..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Stock Available</label>
                            <input
                                type="number"
                                name="stock"
                                min="0"
                                value={formData.stock}
                                onChange={handleInputChange}
                                className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-800">
                        <label className="block text-sm uppercase tracking-wider text-gray-400 mb-4">Image URLs</label>
                        <div className="space-y-4">
                            {imageUrls.map((url, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <input
                                        type="url"
                                        value={url}
                                        onChange={(e) => handleImageUrlChange(index, e.target.value)}
                                        className="flex-1 bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-yellow-600 transition-colors"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                    {imageUrls.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeImageUrlField(index)}
                                            className="p-3 text-gray-500 hover:text-red-500 transition-colors"
                                            title="Remove image URL"
                                        >
                                            <X size={20} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={addImageUrlField}
                            className="mt-4 flex items-center gap-2 text-sm text-yellow-600 hover:text-yellow-500 transition-colors uppercase tracking-wider"
                        >
                            <Plus size={16} /> Add Another Image
                        </button>
                    </div>

                    <div className="pt-8">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 bg-white text-black py-4 uppercase tracking-widest font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Adding...' : (
                                <>
                                    <Upload size={20} /> Add Megacar
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Management List */}
            <div className="max-w-4xl mx-auto mt-24">
                <div className="mb-8">
                    <h2 className="text-3xl font-light tracking-wider mb-4 uppercase">Manage Megacars</h2>
                    <div className="w-24 h-1 bg-yellow-600"></div>
                </div>

                <div className="bg-[#111] border border-gray-800 rounded overflow-hidden">
                    {cars.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">No cars available. Add one above.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase tracking-wider">
                                        <th className="p-4">Model</th>
                                        <th className="p-4">Year</th>
                                        <th className="p-4">Price</th>
                                        <th className="p-4">Stock</th>
                                        <th className="p-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cars.map(car => (
                                        <tr key={car.id} className="border-b border-gray-800/50 hover:bg-gray-900/50 transition-colors">
                                            <td className="p-4 font-medium">{car.model}</td>
                                            <td className="p-4 text-gray-400">{car.year || '-'}</td>
                                            <td className="p-4 text-yellow-500/80">{car.price ? `$ ${car.price}` : 'Ask'}</td>
                                            <td className="p-4">
                                                <span className={car.stock > 0 ? 'text-green-400' : 'text-red-400'}>
                                                    {car.stock > 0 ? car.stock : 'Out'}
                                                </span>
                                            </td>
                                            <td className="p-4 flex items-center justify-end gap-3">
                                                <button 
                                                    onClick={() => navigate(`/admin/edit-car/${car.id}`)}
                                                    className="text-gray-400 hover:text-white transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit size={18} />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(car.id)}
                                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
