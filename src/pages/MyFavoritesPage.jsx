import React from 'react';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GameCard from '../components/GameCard';
import { HeartOff } from 'lucide-react';

const MyFavoritesPage = () => {
    const { favorites } = useSelector((state) => state.games);

    return (
        <div className="min-h-screen flex flex-col bg-slate-900 text-white font-sans">
            <Header />
            <main className="grow container mx-auto px-4 py-8">
                <h1 className="text-4xl font-black mb-8 text-center bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500">
                    Mis Favoritos
                </h1>

                {favorites.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-slate-800/50 rounded-3xl border border-slate-700">
                        <HeartOff size={64} className="text-slate-500 mb-4" />
                        <h2 className="text-2xl font-bold text-slate-300 mb-2">No tienes favoritos aún</h2>
                        <p className="text-slate-400">Marca los juegos que te gusten con el corazón.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fadeIn">
                        {favorites.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default MyFavoritesPage;
