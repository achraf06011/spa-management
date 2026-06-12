import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, UserCheck, UserX, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import Modal from '../../components/ui/Modal';
import { formatDateShort, STATUS_LABELS, STATUS_CLASSES } from '../../utils/constants';
import api from '../../utils/api';

export default function AdminClients() {
  const [clients,  setClients]  = useState([]);
  const [total,    setTotal]    = useState(0);
  const [search,   setSearch]   = useState('');
  const [loading,  setLoading]  = useState(true);
  const [selected, setSelected] = useState(null);
  const [page,     setPage]     = useState(1);

  const fetchClients = useCallback(() => {
    setLoading(true);
    const q = new URLSearchParams({ page, limit:15 });
    if (search) q.set('search', search);
    api.get(`/clients?${q}`)
      .then(r => { setClients(r.data.clients); setTotal(r.data.total); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, page]);

  useEffect(() => { fetchClients(); }, [fetchClients]);

  const openDetail = async (id) => {
    try {
      const { data } = await api.get(`/clients/${id}`);
      setSelected(data);
    } catch { toast.error('Erreur'); }
  };

  const toggleActive = async (id) => {
    try {
      const { data } = await api.patch(`/clients/${id}/toggle`);
      toast.success(data.message);
      fetchClients();
      if (selected?.id === id) setSelected(s => ({ ...s, isActive: data.isActive }));
    } catch { toast.error('Erreur'); }
  };

  return (
    <AdminLayout title="Gestion des clients">
      {/* Stats mini */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <p className="text-2xl font-bold text-spa-black">{total}</p>
          <p className="text-gray-500 text-sm">Total clients</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <p className="text-2xl font-bold text-green-500">{clients.filter(c => c.isActive).length}</p>
          <p className="text-gray-500 text-sm">Clients actifs</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Rechercher par nom ou email…" value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }} className="input-field pl-9" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-beige">
                {['Client','Email','Téléphone','Réservations','Inscrit le','Statut','Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={7} className="py-16 text-center">
                  <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
                </td></tr>
              ) : clients.length === 0 ? (
                <tr><td colSpan={7} className="py-12 text-center text-gray-400">Aucun client trouvé</td></tr>
              ) : clients.map((c, i) => (
                <motion.tr key={c.id} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.03 }}
                  className="hover:bg-beige/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-xs shrink-0">
                        {c.firstName[0]}
                      </div>
                      <span className="font-medium text-spa-black">{c.firstName} {c.lastName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{c.email}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{c.phone || '—'}</td>
                  <td className="px-4 py-3">
                    <span className="font-medium text-spa-black">{c.totalReservations}</span>
                    <span className="text-gray-400 text-xs ml-1">({c.completedReservations} terminées)</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{formatDateShort(c.createdAt)}</td>
                  <td className="px-4 py-3">
                    <span className={c.isActive ? 'badge bg-green-100 text-green-700' : 'badge bg-gray-100 text-gray-500'}>
                      {c.isActive ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openDetail(c.id)} className="p-1.5 hover:bg-beige rounded-lg transition-colors">
                        <Eye className="w-3.5 h-3.5 text-gold" />
                      </button>
                      <button onClick={() => toggleActive(c.id)}
                        className="p-1.5 hover:bg-beige rounded-lg transition-colors"
                        title={c.isActive ? 'Désactiver' : 'Activer'}>
                        {c.isActive ? <UserX className="w-3.5 h-3.5 text-red-400" /> : <UserCheck className="w-3.5 h-3.5 text-green-500" />}
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Fiche client" size="lg">
        {selected && (
          <div className="space-y-6">
            {/* Profile */}
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center text-white text-2xl font-serif font-bold shrink-0">
                {selected.firstName[0]}
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold">{selected.firstName} {selected.lastName}</h3>
                <p className="text-gray-400 text-sm">{selected.email}</p>
                {selected.phone && <p className="text-gray-400 text-sm">{selected.phone}</p>}
              </div>
              <div className="ml-auto">
                <button onClick={() => toggleActive(selected.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    selected.isActive ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-green-50 text-green-500 hover:bg-green-100'
                  }`}>
                  {selected.isActive ? 'Désactiver' : 'Activer'}
                </button>
              </div>
            </div>

            {/* Reservations */}
            <div>
              <h4 className="font-semibold text-spa-black mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold" /> Dernières réservations
              </h4>
              {selected.reservations?.length === 0 ? (
                <p className="text-gray-400 text-sm">Aucune réservation</p>
              ) : (
                <div className="space-y-2">
                  {selected.reservations?.map(r => (
                    <div key={r.id} className="flex items-center justify-between p-3 bg-beige rounded-xl text-sm">
                      <span className="font-medium">{r.serviceName}</span>
                      <span className="text-gray-500 text-xs">{formatDateShort(r.date)} {r.startTime?.slice(0,5)}</span>
                      <span className={STATUS_CLASSES[r.status]}>{STATUS_LABELS[r.status]}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
