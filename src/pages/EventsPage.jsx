import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvents, joinEvent, leaveEvent } from '../features/events/eventsSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, MapPin, Loader2, Check, X } from 'lucide-react';

const EventsPage = () => {
    const dispatch = useDispatch();
    const { list: events, joinedEvents, status, error } = useSelector((state) => state.events);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchEvents());
        }
    }, [status, dispatch]);

    const handleJoin = (event) => {
        dispatch(joinEvent(event));
    };

    const handleLeave = (eventId) => {
        dispatch(leaveEvent(eventId));
    };

    const isJoined = (eventId) => {
        return joinedEvents.some(e => e.id === eventId);
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-900 text-white font-sans">
            <Header />
            <main className="grow container mx-auto px-4 py-8">
                <h1 className="text-4xl md:text-5xl font-black text-center mb-12 bg-clip-text text-transparent bg-linear-to-r from-teal-400 to-blue-500">
                    Próximos Eventos
                </h1>

                {status === 'loading' ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="animate-spin text-teal-500" size={48} />
                    </div>
                ) : status === 'failed' ? (
                    <div className="text-center text-red-400 py-10">
                        Error al cargar eventos: {error}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {events.map((event) => (
                            <div key={event.id} className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-teal-500 transition-all duration-300 transform hover:-translate-y-1">
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Event+Image' }}
                                    />
                                    <div className="absolute top-0 right-0 bg-teal-600 text-white px-3 py-1 m-2 rounded-full text-sm font-bold shadow-md">
                                        {event.date}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 text-white">{event.title}</h3>
                                    <div className="flex items-center text-slate-400 mb-4">
                                        <MapPin size={16} className="mr-1" />
                                        <span>{event.location}</span>
                                    </div>
                                    <p className="text-slate-300 mb-6 line-clamp-3">{event.description}</p>

                                    {isJoined(event.id) ? (
                                        <button
                                            onClick={() => handleLeave(event.id)}
                                            className="w-full py-2 bg-red-500/20 text-red-400 border border-red-500/50 rounded-lg hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2"
                                        >
                                            <X size={18} /> Cancelar Asistencia
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleJoin(event)}
                                            className="w-full py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-teal-500/25"
                                        >
                                            <Calendar size={18} /> Apuntarse
                                        </button>
                                    )}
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

export default EventsPage;
