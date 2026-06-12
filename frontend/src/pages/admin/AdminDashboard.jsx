import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Users, Clock, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { STATUS_LABELS, STATUS_CLASSES, formatDateShort } from '../../utils/constants';
import api from '../../utils/api';

export default function AdminDashboard() {
  const [stats,  setStats]  = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    api.get('/stats/dashboard').then(r => setStats(r.data)).catch(() => {});
    api.get('/reservations?limit=8').then(r => setRecent(r.data.reservations || [])).catch(() => {});
  }, []);

  const STAT_CARDS = stats ? [
    { label:'Réservations ce mois', value: stats.monthReservations, icon: Calendar,    color:'text-blue-500',   bg:'bg-blue-50',   sub:`${stats.totalReservations} au total` },
    { label:'Revenus ce mois',      value: `${stats.monthRevenue} MAD`, icon: TrendingUp, color:'text-green-500', bg:'bg-green-50', sub:`${stats.totalRevenue} MAD au total` },
    { label:'Clients actifs',       value: stats.totalClients,     icon: Users,        color:'text-purple-500', bg:'bg-purple-50', sub:`+${stats.newClients} ce mois` },
    { label:'En attente',           value: stats.pendingReservations, icon: Clock,     color:'text-amber-500',  bg:'bg-amber-50',  sub:'À confirmer' },
  ] : [];

  return (
    <AdminLayout title="Tableau de bord">
      {/* Welcome */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
        className="mb-6 p-5 bg-gradient-to-r from-spa-black to-gray-800 rounded-2xl text-white">
        <p className="text-white/60 text-sm">Bienvenue !</p>
        <h2 className="font-serif text-2xl font-bold mt-0.5">Voici votre aperçu du jour 🌿</h2>
      </motion.div>

      {/* Stats */}
      {stats ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {STAT_CARDS.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.1 }}
              className="bg-white rounded-2xl p-5 shadow-card">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center`}>
                  <c.icon className={`w-5 h-5 ${c.color}`} />
                </div>
              </div>
              <p className="text-2xl font-bold text-spa-black">{c.value}</p>
              <p className="text-gray-500 text-sm">{c.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {Array(4).fill(null).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-card animate-pulse">
              <div className="w-10 h-10 rounded-xl bg-gray-200 mb-3" />
              <div className="h-7 bg-gray-200 rounded w-1/2 mb-1" />
              <div className="h-4 bg-gray-100 rounded w-3/4" />
            </div>
          ))}
        </div>
      )}

      {/* Quick links */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {[
          { to:'/admin/reservations', label:'Gérer les réservations', icon: Calendar,   color:'bg-blue-600'   },
          { to:'/admin/services',     label:'Gérer les services',     icon: CheckCircle, color:'bg-gold'       },
          { to:'/admin/stats',        label:'Voir les statistiques',  icon: TrendingUp, color:'bg-purple-600' },
        ].map(l => (
          <Link key={l.to} to={l.to}
            className={`${l.color} rounded-2xl p-4 flex items-center justify-between text-white group hover:opacity-90 transition-opacity`}>
            <div>
              <l.icon className="w-5 h-5 mb-2 opacity-80" />
              <p className="font-medium text-sm">{l.label}</p>
            </div>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>

      {/* Recent reservations */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-spa-black">Réservations récentes</h3>
          <Link to="/admin/reservations" className="text-sm text-gold hover:underline flex items-center gap-1">
            Voir tout <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-beige">
                {['Client','Service','Date','Heure','Employé','Statut'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recent.map(r => (
                <tr key={r.id} className="hover:bg-beige/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-spa-black">{r.clientFirstName} {r.clientLastName}</td>
                  <td className="px-4 py-3 text-gray-600">{r.serviceName}</td>
                  <td className="px-4 py-3 text-gray-500">{formatDateShort(r.date)}</td>
                  <td className="px-4 py-3 text-gray-500">{r.startTime?.slice(0,5)}</td>
                  <td className="px-4 py-3 text-gray-500">{r.employeeFirstName || '—'}</td>
                  <td className="px-4 py-3"><span className={STATUS_CLASSES[r.status]}>{STATUS_LABELS[r.status]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {recent.length === 0 && (
            <div className="py-10 text-center text-gray-400 text-sm">Aucune réservation</div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
