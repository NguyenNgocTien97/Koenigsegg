import React, { useState, useEffect } from 'react';
import { fetchCars, insertCar, updateCar, deleteCar } from '../../core/neonClient';
import { Car, Plus, Search, Edit, Trash2, X, Check, Upload, RefreshCw, DollarSign, Layers, Tag, Calendar, ShieldCheck, Sparkles, Filter, Download } from 'lucide-react';
import { exportToCSV } from '../../utils/exportUtils';

export default function CarsTab() {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    const [searchTerm, setSearchTerm] = useState('');
    const [stockFilter, setStockFilter] = useState('all'); // 'all' | 'in_stock' | 'out_of_stock'
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCarId, setEditingCarId] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        model: '',
        year: '',
        color: '',
        engine: '',
        price: '',
        description: '',
        stock: 1
    });

    const [imageUrls, setImageUrls] = useState(['']);

    const loadCars = async () => {
        setLoading(true);
        try {
            const data = await fetchCars();
            setCars(data || []);
            setError('');
        } catch (err) {
            setError(err.message || 'Lỗi tải danh sách xe');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCars();
    }, []);

    const resetForm = () => {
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
        setEditingCarId(null);
        setIsFormOpen(false);
    };

    const handleOpenAdd = () => {
        resetForm();
        setIsFormOpen(true);
    };

    const handleOpenEdit = (car) => {
        setEditingCarId(car.id);
        setFormData({
            model: car.model || '',
            year: car.year || '',
            color: car.color || '',
            engine: car.engine || '',
            price: car.price || '',
            description: car.description || '',
            stock: car.stock !== null && car.stock !== undefined ? car.stock : 1
        });
        setImageUrls(car.image_urls?.length ? car.image_urls : ['']);
        setIsFormOpen(true);
    };

    const handleDelete = async (id, modelName) => {
        if (window.confirm(`Bạn có chắc chắn muốn xóa siêu xe "${modelName || 'này'}" khỏi hệ thống?`)) {
            try {
                await deleteCar(id);
                setSuccess('Đã xóa siêu xe thành công');
                loadCars();
                setTimeout(() => setSuccess(''), 3000);
            } catch (err) {
                alert(err.message || 'Lỗi khi xóa siêu xe');
            }
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        if (name === 'price') {
            const numericValue = value.replace(/\D/g, '');
            formattedValue = numericValue ? Number(numericValue).toLocaleString('en-US') : '';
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
        setImageUrls(newUrls.length ? newUrls : ['']);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            const filteredUrls = imageUrls.filter(url => url.trim() !== '');

            const carData = {
                ...formData,
                year: parseInt(formData.year) || null,
                stock: parseInt(formData.stock) || 0,
                image_urls: filteredUrls
            };

            if (editingCarId) {
                await updateCar(editingCarId, carData);
                setSuccess('Cập nhật thông tin siêu xe thành công!');
            } else {
                await insertCar(carData);
                setSuccess('Thêm siêu xe mới vào kho thành công!');
            }

            loadCars();
            resetForm();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.message || 'Có lỗi xảy ra khi lưu siêu xe');
        } finally {
            setSubmitting(false);
        }
    };

    const handleExportCarsCSV = () => {
        const headers = [
            { key: 'id', label: 'ID Mẫu Xe' },
            { key: 'model', label: 'Mẫu Siêu Xe' },
            { key: 'year', label: 'Năm Sản Xuất' },
            { key: 'engine', label: 'Động Cơ' },
            { key: 'color', label: 'Màu Sắc' },
            { key: 'price', label: 'Giá Niêm Yết (USD)' },
            { key: 'stock', label: 'Số Lượng Tồn Kho' },
            { key: 'description', label: 'Mô Tả Sản Phẩm' }
        ];
        exportToCSV('danh_sach_kho_sieu_xe_koenigsegg.csv', filteredCars, headers);
    };

    const filteredCars = cars.filter(car => {
        const term = searchTerm.toLowerCase();
        const matchesTerm = (
            car.model?.toLowerCase().includes(term) ||
            car.color?.toLowerCase().includes(term) ||
            car.engine?.toLowerCase().includes(term) ||
            String(car.year || '').includes(term)
        );

        if (!matchesTerm) return false;

        if (stockFilter === 'in_stock') return (car.stock || 0) > 0;
        if (stockFilter === 'out_of_stock') return (car.stock || 0) <= 0;
        return true;
    });

    const totalStock = cars.reduce((acc, car) => acc + (car.stock || 0), 0);

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Car className="text-yellow-500" size={24} />
                        <h1 className="text-3xl font-light tracking-wider uppercase">Quản Lý Kho Siêu Xe</h1>
                    </div>
                    <p className="text-neutral-400 text-sm">Danh mục mẫu xe Koenigsegg, cấu hình số lượng tồn kho & cập nhật giá niêm yết</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                    <button 
                        onClick={handleExportCarsCSV}
                        className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-white/10 rounded-xl text-sm text-neutral-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                        title="Xuất danh sách kho xe ra file CSV"
                    >
                        <Download size={14} className="text-yellow-500" />
                        <span>Xuất CSV Kho</span>
                    </button>

                    <button 
                        onClick={loadCars}
                        className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-white/10 rounded-xl text-sm text-neutral-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                        title="Tải lại danh sách"
                    >
                        <RefreshCw size={14} className={loading ? 'animate-spin text-yellow-500' : ''} />
                        <span>Đồng bộ kho</span>
                    </button>

                    <button 
                        onClick={handleOpenAdd}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 cursor-pointer"
                    >
                        <Plus size={16} />
                        <span>Thêm Siêu Xe Mới</span>
                    </button>
                </div>
            </div>

            {/* Notification messages */}
            {error && (
                <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-6 py-4 rounded-xl text-sm flex items-center justify-between">
                    <span>{error}</span>
                    <button onClick={() => setError('')}><X size={16} /></button>
                </div>
            )}
            {success && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-6 py-4 rounded-xl text-sm flex items-center justify-between">
                    <span>{success}</span>
                    <button onClick={() => setSuccess('')}><X size={16} /></button>
                </div>
            )}

            {/* Overview Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-neutral-950/80 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">Tổng Số Mẫu Xe</span>
                        <div className="w-8 h-8 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500">
                            <Layers size={16} />
                        </div>
                    </div>
                    <div className="text-2xl font-light tracking-wide text-white">{cars.length} <span className="text-xs text-neutral-400">dòng xe</span></div>
                </div>

                <div className="bg-neutral-950/80 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">Tổng Tồn Kho Sẵn Có</span>
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                            <ShieldCheck size={16} />
                        </div>
                    </div>
                    <div className="text-2xl font-light tracking-wide text-white">{totalStock} <span className="text-xs text-neutral-400">chiếc</span></div>
                </div>

                <div className="bg-neutral-950/80 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">Tình Trạng Kho</span>
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                            <Sparkles size={16} />
                        </div>
                    </div>
                    <div className="text-2xl font-light tracking-wide text-emerald-400 text-base flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Đang hoạt động tốt
                    </div>
                </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-neutral-950 border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                        <input 
                            type="text"
                            placeholder="Tìm kiếm mẫu xe, màu sắc, động cơ..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-neutral-900 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-yellow-500/50"
                        />
                        {searchTerm && (
                            <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white">
                                <X size={14} />
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2 bg-neutral-900 border border-white/10 rounded-xl p-1 text-xs w-full md:w-auto">
                        <button
                            onClick={() => setStockFilter('all')}
                            className={`px-3 py-1.5 rounded-lg transition-all ${stockFilter === 'all' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 font-semibold' : 'text-neutral-400 hover:text-white'}`}
                        >
                            Tất Cả Kho
                        </button>
                        <button
                            onClick={() => setStockFilter('in_stock')}
                            className={`px-3 py-1.5 rounded-lg transition-all ${stockFilter === 'in_stock' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold' : 'text-neutral-400 hover:text-white'}`}
                        >
                            Còn Hàng
                        </button>
                        <button
                            onClick={() => setStockFilter('out_of_stock')}
                            className={`px-3 py-1.5 rounded-lg transition-all ${stockFilter === 'out_of_stock' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30 font-semibold' : 'text-neutral-400 hover:text-white'}`}
                        >
                            Hết Hàng
                        </button>
                    </div>
                </div>

                <div className="text-xs text-neutral-400 font-medium">
                    Hiển thị <span className="text-white font-bold">{filteredCars.length}</span> / {cars.length} sản phẩm
                </div>
            </div>

            {/* Table View of Cars */}
            <div className="bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                {loading ? (
                    <div className="p-12 flex flex-col items-center justify-center text-neutral-400 gap-3">
                        <div className="w-8 h-8 border-2 border-white/20 border-t-yellow-500 rounded-full animate-spin"></div>
                        <p className="text-xs uppercase tracking-widest">Đang tải dữ liệu siêu xe...</p>
                    </div>
                ) : filteredCars.length === 0 ? (
                    <div className="p-12 text-center text-neutral-500 space-y-3">
                        <Car size={36} className="mx-auto text-neutral-600" />
                        <p className="text-sm">Không tìm thấy siêu xe nào phù hợp.</p>
                        {searchTerm && (
                            <button onClick={() => setSearchTerm('')} className="text-xs text-yellow-500 hover:underline">Xóa bộ lọc tìm kiếm</button>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 bg-white/5 text-neutral-400 text-[11px] uppercase tracking-wider">
                                    <th className="py-3.5 px-6">Hình ảnh & Mẫu xe</th>
                                    <th className="py-3.5 px-4">Năm SX</th>
                                    <th className="py-3.5 px-4">Động cơ</th>
                                    <th className="py-3.5 px-4">Màu sắc</th>
                                    <th className="py-3.5 px-4">Giá Niêm Yết (USD)</th>
                                    <th className="py-3.5 px-4">Tồn Kho</th>
                                    <th className="py-3.5 px-6 text-right">Thao Tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-sm">
                                {filteredCars.map((car) => {
                                    const mainImage = car.image_urls?.[0] || '/ghost-logo.png';
                                    return (
                                        <tr key={car.id} className="hover:bg-white/[0.02] transition-colors group">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-10 rounded-lg bg-neutral-900 border border-white/10 overflow-hidden flex items-center justify-center flex-shrink-0">
                                                        <img 
                                                            src={mainImage} 
                                                            alt={car.model} 
                                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                                            onError={(e) => { e.target.onerror = null; e.target.src = '/ghost-logo.png'; }}
                                                        />
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold text-white group-hover:text-yellow-400 transition-colors">
                                                            {car.model}
                                                        </div>
                                                        {car.description && (
                                                            <div className="text-xs text-neutral-400 line-clamp-1 max-w-xs">
                                                                {car.description}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-4 px-4 text-neutral-300">
                                                <span className="inline-flex items-center gap-1 text-xs">
                                                    <Calendar size={12} className="text-neutral-500" />
                                                    {car.year || 'N/A'}
                                                </span>
                                            </td>

                                            <td className="py-4 px-4 text-neutral-300 text-xs font-mono">
                                                {car.engine || 'N/A'}
                                            </td>

                                            <td className="py-4 px-4 text-neutral-300 text-xs">
                                                {car.color ? (
                                                    <span className="inline-block px-2.5 py-1 rounded-full bg-neutral-900 border border-white/10 text-neutral-300">
                                                        {car.color}
                                                    </span>
                                                ) : 'N/A'}
                                            </td>

                                            <td className="py-4 px-4 font-semibold text-yellow-400">
                                                {car.price ? `$ ${car.price}` : 'Thỏa thuận'}
                                            </td>

                                            <td className="py-4 px-4">
                                                {car.stock > 0 ? (
                                                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                        Còn {car.stock} xe
                                                    </span>
                                                ) : (
                                                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                                                        Hết hàng
                                                    </span>
                                                )}
                                            </td>

                                            <td className="py-4 px-6 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button 
                                                        onClick={() => handleOpenEdit(car)}
                                                        className="p-2 rounded-lg bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                                                        title="Sửa thông tin xe"
                                                    >
                                                        <Edit size={14} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDelete(car.id, car.model)}
                                                        className="p-2 rounded-lg bg-neutral-900 border border-white/10 text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                                                        title="Xóa siêu xe"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal Add / Edit Form */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
                    <div className="bg-neutral-950 border border-white/15 rounded-2xl p-6 md:p-8 max-w-2xl w-full relative shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div className="flex items-center gap-2">
                                <Car size={20} className="text-yellow-500" />
                                <h3 className="text-base font-bold text-white uppercase tracking-wider">
                                    {editingCarId ? 'Cập Nhật Siêu Xe Koenigsegg' : 'Thêm Siêu Xe Mới Vào Kho'}
                                </h3>
                            </div>
                            <button 
                                onClick={() => setIsFormOpen(false)}
                                className="p-1.5 hover:bg-white/10 text-neutral-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                                        Tên Mẫu Xe (Model) *
                                    </label>
                                    <input 
                                        type="text"
                                        name="model"
                                        required
                                        placeholder="Ví dụ: Jesko Absolut"
                                        value={formData.model}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                                        Năm Sản Xuất
                                    </label>
                                    <input 
                                        type="number"
                                        name="year"
                                        placeholder="Ví dụ: 2025"
                                        value={formData.year}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                                        Màu Ngoại Thất
                                    </label>
                                    <input 
                                        type="text"
                                        name="color"
                                        placeholder="Ví dụ: Tang Orange / Imperial Blue"
                                        value={formData.color}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                                        Động Cơ
                                    </label>
                                    <input 
                                        type="text"
                                        name="engine"
                                        placeholder="Ví dụ: 5.0L Twin-Turbo V8"
                                        value={formData.engine}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                                        Giá Niêm Yết (USD)
                                    </label>
                                    <input 
                                        type="text"
                                        name="price"
                                        placeholder="Ví dụ: 3,400,000"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                                        Số Lượng Tồn Kho
                                    </label>
                                    <input 
                                        type="number"
                                        name="stock"
                                        min="0"
                                        value={formData.stock}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                                        Mô Tả Siêu Xe
                                    </label>
                                    <textarea 
                                        name="description"
                                        rows={3}
                                        placeholder="Nhập chi tiết về thiết kế, công nghệ và thông số..."
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                    />
                                </div>
                            </div>

                            {/* Image URLs input */}
                            <div className="space-y-3 pt-2 border-t border-white/10">
                                <label className="block text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                                    Danh Sách Đồ Họa / Đường Dẫn Ảnh (URLs)
                                </label>
                                {imageUrls.map((url, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <input 
                                            type="url"
                                            placeholder="https://..."
                                            value={url}
                                            onChange={(e) => handleImageUrlChange(idx, e.target.value)}
                                            className="flex-1 bg-neutral-900 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500"
                                        />
                                        {imageUrls.length > 1 && (
                                            <button 
                                                type="button" 
                                                onClick={() => removeImageUrlField(idx)}
                                                className="p-2 text-neutral-500 hover:text-rose-400 hover:bg-white/5 rounded-lg"
                                            >
                                                <X size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button 
                                    type="button" 
                                    onClick={addImageUrlField}
                                    className="text-xs text-yellow-500 hover:underline inline-flex items-center gap-1 font-semibold"
                                >
                                    <Plus size={14} /> Thêm đường dẫn ảnh
                                </button>
                            </div>

                            {/* Actions */}
                            <div className="pt-4 border-t border-white/10 flex gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setIsFormOpen(false)}
                                    className="py-2.5 px-5 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-400 hover:text-white text-xs font-semibold uppercase rounded-xl transition-colors"
                                >
                                    Hủy Bỏ
                                </button>
                                <button 
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 py-2.5 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    {submitting ? 'Đang lưu...' : (
                                        <>
                                            <Check size={16} />
                                            <span>{editingCarId ? 'Lưu Cập Nhật' : 'Tạo Mới Siêu Xe'}</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
