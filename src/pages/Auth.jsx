import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { signInUser } from '../core/neonClient';
import { 
    Crown, 
    ShieldCheck, 
    Mail, 
    Key, 
    Eye, 
    EyeOff, 
    ArrowRight,
    Lock
} from 'lucide-react';

export default function Auth() {
    const navigate = useNavigate();
    const location = useLocation();

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [loading, setLoading] = useState(false);

    // Handle Auth Submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setLoading(true);

        try {
            const from = location.state?.from?.pathname || '/admin';
            await signInUser(email, password);
            navigate(from);
        } catch (error) {
            setErrorMsg(error.message || 'Xác thực thất bại. Vui lòng kiểm tra lại Email và Mật khẩu Quản trị.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050507] text-white flex items-center justify-center p-4 md:p-8 font-sans selection:bg-[#C5A059] selection:text-black relative overflow-hidden">
            
            {/* Ambient Gold & Obsidian Blur Background Orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C5A059]/5 rounded-full blur-[160px] pointer-events-none" />

            {/* CENTERED ULTRA-LUXURY OBSIDIAN AUTH CARD */}
            <div className="w-full max-w-md bg-[#0E0E12]/95 border border-[#C5A059]/30 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-2xl relative z-10 space-y-6">
                
                {/* Top Royal Crown Emblem & Branding Header */}
                <div className="text-center space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#050507] border border-[#C5A059]/40 flex items-center justify-center mx-auto shadow-lg shadow-[#C5A059]/15">
                        <Crown className="w-7 h-7 text-[#C5A059]" />
                    </div>
                    <div>
                        <span className="text-xs font-black tracking-[0.3em] text-[#C5A059] uppercase block">
                            KOENIGSEGG
                        </span>
                        <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-white uppercase mt-1">
                            EXECUTIVE & CRM VAULT
                        </h1>
                        <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-1 flex items-center justify-center gap-1">
                            <Lock className="w-3 h-3 text-[#C5A059]" />
                            <span>RESTRICTED ACCESS PORTAL</span>
                        </p>
                    </div>
                </div>

                {/* Error Toast Message */}
                {errorMsg && (
                    <div className="p-3.5 rounded-xl text-xs font-medium text-center bg-red-950/80 text-red-300 border border-red-800/80 animate-in fade-in duration-200">
                        {errorMsg}
                    </div>
                )}

                {/* Auth Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Email Field */}
                    <div>
                        <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                            EXECUTIVE EMAIL ADDRESS
                        </label>
                        <div className="relative">
                            <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059]" />
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                                placeholder="admin@koenigsegg.com"
                                className="w-full pl-10 pr-4 py-3 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none transition duration-200" 
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                            ACCESS PASSWORD
                        </label>
                        <div className="relative">
                            <Key className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059]" />
                            <input 
                                type={showPassword ? "text" : "password"} 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                placeholder="••••••••••••"
                                className="w-full pl-10 pr-10 py-3 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none transition duration-200" 
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        disabled={loading} 
                        className="w-full py-3.5 bg-gradient-to-r from-[#C5A059] via-amber-200 to-[#C5A059] text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl hover:shadow-xl hover:shadow-[#C5A059]/25 transition-all duration-300 disabled:opacity-50 mt-2 flex items-center justify-center gap-2 group cursor-pointer"
                    >
                        {loading ? (
                            <span>AUTHENTICATING...</span>
                        ) : (
                            <>
                                <span>SIGN IN TO CONTROL CENTER</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                {/* Bottom Security Footer */}
                <div className="pt-4 border-t border-white/10 text-center text-[10px] text-gray-500 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Neon PostgreSQL DB Security Protocol</span>
                </div>

            </div>
        </div>
    );
}
