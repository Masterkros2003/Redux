import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { leaveEvent } from '../features/events/eventsSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MapPin, X, CalendarOff } from 'lucide-react';

const MyEventsPage = () => {
    const dispatch = useDispatch();
    const { joinedEvents } = useSelector((state) => state.events);

    const handleLeave = (eventId) => {
        dispatch(leaveEvent(eventId));
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-900 text-white font-sans">
            <Header />
            <main className="grow container mx-auto px-4 py-8">
                <h1 className="text-4xl font-black mb-8 text-center bg-clip-text text-transparent bg-linear-to-r from-teal-400 to-blue-500">
                    Mis Eventos
                </h1>

                {joinedEvents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-slate-800/50 rounded-3xl border border-slate-700">
                        <CalendarOff size={64} className="text-slate-500 mb-4" />
                        <h2 className="text-2xl font-bold text-slate-300 mb-2">No tienes eventos programados</h2>
                        <p className="text-slate-400">¡Explora la sección de eventos y apúntate a los que te interesen!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {joinedEvents.map((event) => (
                            <div key={event.id} className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700">
                                <div className="h-40 overflow-hidden relative">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Event+Image' }}
                                    />
                                    <div className="absolute top-0 right-0 bg-teal-600 text-white px-3 py-1 m-2 rounded-full text-sm font-bold shadow-md">
                                        {event.date}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 text-white">{event.title}</h3>
                                    <div className="flex items-center text-slate-400 mb-6">
                                        <MapPin size={16} className="mr-1" />
                                        <span>{event.location}</span>
                                    </div>

                                    <button
                                        onClick={() => handleLeave(event.id)}
                                        className="w-full py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2"
                                    >
                                        <X size={18} /> Cancelar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default MyEventsPage;
