import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Sparkles, ArrowRight, Star, User } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WhatsAppButton from '../../components/WhatsAppButton';
import { useAuth } from '../../context/AuthContext';
import { STATUS_LABELS, STATUS_CLASSES, formatDateShort } from '../../utils/constants';
import api from '../../utils/api';

export default function ClientDashboard() {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading,      setLoading]      = useState(true);

  useEffect(() => {
    api.get('/reservations?limit=5').then(r => setReservations(r.data.reservations)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const upcoming  = reservations.filter(r => ['pending','confirmed'].includes(r.status));
  const completed = reservations.filter(r => r.status === 'completed').length;

  return (
    <div className="min-h-screen bg-beige">
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-8 bg-spa-black relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-8">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <p className="text-gold text-sm font-medium tracking-widest uppercase mb-2">Espace Client</p>
            <h1 className="font-serif text-4xl font-bold text-white">
              Bonjour, <span className="text-gold">{user?.firstName}</span> ✨
            </h1>
            <p className="text-gray-400 mt-2">Bienvenue dans votre espace bien-être personnel.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Stats cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Calendar, label:'Réservations à venir', value: upcoming.length, color:'text-blue-500',  bg:'bg-blue-50'    },
            { icon: Star,     label:'Soins complétés',      value: completed,       color:'text-green-500', bg:'bg-green-50'   },
            { icon: Sparkles, label:'Points fidélité',      value: completed * 50,  color:'text-gold',      bg:'bg-gold/10'    },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.1 }}
              className="bg-white rounded-2xl p-5 shadow-card">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold text-spa-black">{s.value}</p>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Link to="/booking" className="bg-gold rounded-2xl p-6 flex items-center justify-between group hover:bg-gold-dark transition-colors">
            <div>
              <p className="text-white/80 text-sm mb-1">Nouveau soin</p>
              <h3 className="font-serif text-xl font-bold text-white">Réserver maintenant</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
          </Link>
          <Link to="/client/bookings" className="bg-white rounded-2xl p-6 flex items-center justify-between border-2 border-gray-100 group hover:border-gold transition-colors">
            <div>
              <p className="text-gray-400 text-sm mb-1">Historique</p>
              <h3 className="font-serif text-xl font-bold text-spa-black">Mes réservations</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-beige flex items-center justify-center group-hover:bg-gold/10 transition-colors">
              <Calendar className="w-6 h-6 text-gold" />
            </div>
          </Link>
        </div>

        {/* Upcoming reservations */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-spa-black">Prochains rendez-vous</h2>
            <Link to="/client/bookings" className="text-sm text-gold hover:underline flex items-center gap-1">
              Voir tout <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="p-8 flex justify-center">
              <div className="w-8 h-8 border-3 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : upcoming.length === 0 ? (
            <div className="p-12 text-center">
              <span className="text-5xl mb-4 block">🌿</span>
              <h3 className="font-serif text-lg font-semibold text-spa-black mb-2">Aucun rendez-vous à venir</h3>
              <p className="text-gray-400 text-sm mb-5">Réservez votre premier soin et commencez votre parcours bien-être.</p>
              <Link to="/booking" className="btn-gold text-sm">Réserver maintenant</Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {upcoming.map(r => (
                <div key={r.id} className="p-5 flex items-center gap-4 hover:bg-beige/50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-gold" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-spa-black truncate">{r.serviceName}</h4>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-gray-400 text-xs flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {formatDateShort(r.date)}
                      </span>
                      <span className="text-gray-400 text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {r.startTime?.slice(0,5)}
                      </span>
                      {(r.employeeFirstName) && (
                        <span className="text-gray-400 text-xs flex items-center gap-1">
                          <User className="w-3 h-3" /> {r.employeeFirstName}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className={STATUS_CLASSES[r.status]}>{STATUS_LABELS[r.status]}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
