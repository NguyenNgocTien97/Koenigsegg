import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getCurrentUser, signOutUser } from '../core/neonClient';

export default function Header() {
    const [user, setUser] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const checkUser = () => {
        setUser(getCurrentUser());
    };

    useEffect(() => {
        checkUser();

        window.addEventListener('authChange', checkUser);

        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('authChange', checkUser);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleLogout = (e) => {
        e.preventDefault();
        signOutUser();
        navigate('/');
    };

    // Ẩn Header công khai của khách hàng khi đang ở trang CRM (/crm), Admin (/admin) hoặc Auth (/auth)
    if (location.pathname.startsWith('/crm') || location.pathname.startsWith('/admin') || location.pathname === '/auth') {
        return null;
    }

    const handleMegacarsClick = (e) => {
        if (location.pathname === '/') {
            e.preventDefault();
            const element = document.getElementById('megacars');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    const handleLogoClick = (e) => {
        if (location.pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/10' : 'py-6 bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link to="/" onClick={handleLogoClick} className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative">
                        <img 
                            src="/ghost-logo.png" 
                            alt="Koenigsegg Ghost Emblem" 
                            className="h-8 w-auto ghost-emblem-aura transition-transform duration-300 group-hover:scale-110" 
                        />
                    </div>
                    <span className="font-light tracking-[0.3em] text-sm uppercase hidden sm:inline-block text-neutral-200 brand-text-flare transition-all duration-300">
                        Koenigsegg
                    </span>
                </Link>
                
                <nav className="flex items-center space-x-8 text-xs font-semibold uppercase tracking-[0.2em]">
                    <Link 
                        to="/" 
                        onClick={handleMegacarsClick}
                        className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                        Megacars
                    </Link>
                    <Link to="/booking" className="text-gray-300 hover:text-white transition-colors duration-200">
                        Book a Viewing
                    </Link>
                    <a 
                        href="/#vip-consultation"
                        onClick={(e) => {
                            if (location.pathname === '/') {
                                e.preventDefault();
                                document.getElementById('vip-consultation')?.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        className="text-yellow-500 hover:text-yellow-400 transition-colors duration-200 cursor-pointer"
                    >
                        VIP Concierge
                    </a>
                    {user && (
                        <Link to="/crm" className="text-amber-400 hover:text-yellow-300 font-bold transition-colors duration-200 border border-yellow-500/30 px-3 py-1 rounded-lg bg-yellow-500/10">
                            CEO CRM Portal
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}
