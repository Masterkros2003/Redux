import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, User, ChevronDown, LogOut } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <header className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50 shadow-md">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-teal-400 hover:text-teal-300 transition">
                    <Gamepad2 size={32} />
                    <span>GameExplore</span>
                </Link>
                <div className="flex items-center gap-8">
                    <nav>
                        <ul className="flex gap-6">
                            <li>
                                <Link to="/" className="text-slate-200 hover:text-teal-400 transition font-medium">Inicio</Link>
                            </li>
                            <li>
                                <Link to="/games" className="text-slate-200 hover:text-teal-400 transition font-medium">Explorar</Link>
                            </li>
                            <li>
                                <Link to="/events" className="text-slate-200 hover:text-teal-400 transition font-medium">Eventos</Link>
                            </li>
                            <li>
                                <Link to="/publishers" className="text-slate-200 hover:text-teal-400 transition font-medium">Publishers</Link>
                            </li>
                        </ul>
                    </nav>

                    {/* User Menu */}
                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="flex items-center gap-2 text-slate-200 hover:text-white transition focus:outline-none"
                        >
                            <div className="w-10 h-10 rounded-full bg-linear-to-tr from-teal-500 to-blue-500 flex items-center justify-center shadow-lg ring-2 ring-slate-700 hover:ring-teal-500 transition-all">
                                <User size={20} className="text-white" />
                            </div>
                            <ChevronDown size={16} className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isMenuOpen && (
                            <div className="absolute right-0 mt-3 w-56 bg-slate-800 rounded-xl shadow-xl border border-slate-700 overflow-hidden py-2 animate-in fade-in zoom-in-95 duration-200">
                                <div className="px-4 py-3 border-b border-slate-700/50 mb-1">
                                    <p className="text-sm text-slate-400">Sesión iniciada como</p>
                                    <p className="text-white font-semibold truncate">Usuario Demo</p>
                                </div>
                                <Link
                                    to="/favorites"
                                    className="block px-4 py-2 text-slate-300 hover:bg-slate-700 hover:text-teal-400 transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Mis Favoritos
                                </Link>
                                <Link
                                    to="/my-events"
                                    className="block px-4 py-2 text-slate-300 hover:bg-slate-700 hover:text-teal-400 transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Mis Eventos
                                </Link>
                                <div className="border-t border-slate-700/50 mt-1 pt-1">
                                    <button
                                        className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors flex items-center gap-2"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <LogOut size={16} />
                                        Cerrar Sesión
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};
export default Header;
