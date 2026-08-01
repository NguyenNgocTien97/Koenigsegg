import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { signInUser, signUpUser } from '../core/neonClient';

export default function Auth() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setLoading(true);

        try {
            const from = location.state?.from?.pathname || '/';
            if (isLogin) {
                await signInUser(email, password);
                navigate(from);
            } else {
                await signUpUser(email, password);
                setErrorMsg('Registration successful! You are now logged in.');
                setTimeout(() => navigate(from), 1500);
            }
        } catch (error) {
            setErrorMsg(error.message || 'An error occurred during authentication.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 pt-20">
            <div className="w-full max-w-md bg-neutral-950 border border-neutral-800 p-8 md:p-12 rounded-2xl shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-extralight tracking-[0.2em] uppercase mb-2">
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </h2>
                    <p className="text-xs text-neutral-400 uppercase tracking-widest font-light">
                        Access Your Koenigsegg Experience
                    </p>
                </div>
                
                {errorMsg && (
                    <div className={`mb-6 p-3.5 rounded text-xs text-center tracking-wide ${
                        errorMsg.includes('successful') ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-red-950 text-red-300 border border-red-800'
                    }`}>
                        {errorMsg}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">
                            Email Address
                        </label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            placeholder="name@example.com"
                            className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors duration-200" 
                        />
                    </div>
                    
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">
                            Password
                        </label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            placeholder="••••••••"
                            className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors duration-200" 
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={loading} 
                        className="w-full py-3.5 bg-white text-black text-xs font-semibold uppercase tracking-[0.2em] rounded hover:bg-neutral-200 transition-colors duration-200 disabled:opacity-50 mt-4"
                    >
                        {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
                    </button>
                </form>
                
                <div className="mt-8 text-center text-xs tracking-wider">
                    <span className="text-neutral-500">
                        {isLogin ? "Don't have an account? " : "Already registered? "}
                    </span>
                    <button 
                        onClick={() => setIsLogin(!isLogin)} 
                        className="text-white hover:underline uppercase font-medium ml-1"
                    >
                        {isLogin ? 'Register Now' : 'Sign In'}
                    </button>
                </div>
            </div>
        </div>
    );
}
