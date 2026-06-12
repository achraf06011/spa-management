import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, Users, Calendar, Award } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import api from '../../utils/api';

const GOLD_PALETTE = ['#D4AF37','#111827','#6B7280','#F59E0B','#10B981','#8B5CF6'];

export default function AdminStats() {
  const [monthly,   setMonthly]   = useState([]);
  const [popular,   setPopular]   = useState([]);
  const [topEmps,   setTopEmps]   = useState([]);
  const [revenue,   setRevenue]   = useState([]);
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    api.get('/stats/dashboard').then(r => setDashboard(r.data)).catch(() => {});
    api.get('/stats/monthly-reservations').then(r => setMonthly(r.data.map(d => ({
      ...d, month: d.month?.slice(5) // show MM only
    })))).catch(() => {});
    api.get('/stats/popular-services').then(r => setPopular(r.data)).catch(() => {});
    api.get('/stats/top-employees').then(r => setTopEmps(r.data)).catch(() => {});
    api.get('/stats/revenue').then(r => setRevenue(r.data.map(d => ({
      ...d, month: d.month?.slice(5)
    })))).catch(() => {});
  }, []);

  const KPIs = dashboard ? [
    { label:'Total réservations', value: dashboard.totalReservations, icon: Calendar,   color:'text-blue-500',   bg:'bg-blue-50'   },
    { label:'Revenus totaux',      value:`${dashboard.totalRevenue} MAD`, icon: TrendingUp, color:'text-gold',   bg:'bg-gold/10'   },
    { label:'Total clients',       value: dashboard.totalClients,     icon: Users,       color:'text-purple-500', bg:'bg-purple-50' },
    { label:'Employés actifs',     value: dashboard.totalEmployees,   icon: Award,       color:'text-green-500', bg:'bg-green-50'  },
  ] : [];

  return (
    <AdminLayout title="Statistiques & Analyses">
      {/* KPIs */}
      {dashboard && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {KPIs.map((k, i) => (
            <motion.div key={k.label} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.1 }}
              className="bg-white rounded-2xl p-5 shadow-card">
              <div className={`w-10 h-10 rounded-xl ${k.bg} flex items-center justify-center mb-3`}>
                <k.icon className={`w-5 h-5 ${k.color}`} />
              </div>
              <p className="text-2xl font-bold text-spa-black">{k.value}</p>
              <p className="text-gray-500 text-sm">{k.label}</p>
            </motion.div>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly reservations */}
        <div className="bg-white rounded-2xl shadow-card p-5">
          <h3 className="font-serif text-lg font-semibold text-spa-black mb-4">Réservations mensuelles</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthly}>
              <defs>
                <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#D4AF37" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize:11 }} />
              <YAxis tick={{ fontSize:11 }} />
              <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 24px rgba(0,0,0,0.12)', fontSize:12 }} />
              <Area type="monotone" dataKey="total" stroke="#D4AF37" strokeWidth={2} fill="url(#gradTotal)" name="Total" />
              <Area type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={2} fill="none" name="Terminées" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue */}
        <div className="bg-white rounded-2xl shadow-card p-5">
          <h3 className="font-serif text-lg font-semibold text-spa-black mb-4">Revenus mensuels (MAD)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize:11 }} />
              <YAxis tick={{ fontSize:11 }} />
              <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 24px rgba(0,0,0,0.12)', fontSize:12 }}
                formatter={v => [`${v} MAD`, 'Revenu']} />
              <Bar dataKey="revenue" fill="#D4AF37" radius={[6,6,0,0]} name="Revenu" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Popular services */}
        <div className="bg-white rounded-2xl shadow-card p-5">
          <h3 className="font-serif text-lg font-semibold text-spa-black mb-4">Services les plus réservés</h3>
          {popular.length ? (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={popular} cx="50%" cy="50%" innerRadius={60} outerRadius={90}
                    dataKey="bookings" nameKey="name" paddingAngle={3}>
                    {popular.map((_, i) => <Cell key={i} fill={GOLD_PALETTE[i % GOLD_PALETTE.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius:12, border:'none', fontSize:12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-3">
                {popular.slice(0,5).map((s, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: GOLD_PALETTE[i % GOLD_PALETTE.length] }} />
                    <span className="text-sm text-gray-600 flex-1 truncate">{s.emoji} {s.name}</span>
                    <span className="text-sm font-medium text-spa-black">{s.bookings}</span>
                  </div>
                ))}
              </div>
            </>
          ) : <p className="text-gray-400 text-sm text-center py-8">Données insuffisantes</p>}
        </div>

        {/* Top employees */}
        <div className="bg-white rounded-2xl shadow-card p-5">
          <h3 className="font-serif text-lg font-semibold text-spa-black mb-4">Employés les plus sollicités</h3>
          <div className="space-y-3">
            {topEmps.map((e, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {`${e.firstName} ${e.lastName}`.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-spa-black truncate">{e.firstName} {e.lastName}</p>
                  <p className="text-xs text-gray-400">{e.specialty}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-spa-black text-sm">{e.bookings}</p>
                  <p className="text-xs text-gold">★ {Number(e.avgRating || 0).toFixed(1)}</p>
                </div>
              </div>
            ))}
            {topEmps.length === 0 && <p className="text-gray-400 text-sm text-center py-8">Données insuffisantes</p>}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
