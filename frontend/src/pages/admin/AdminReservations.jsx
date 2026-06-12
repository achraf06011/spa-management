import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, Filter, CheckCircle, X, Clock, User } from 'lucide-react';
import { toast } from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import Modal from '../../components/ui/Modal';
import { STATUS_LABELS, STATUS_CLASSES, formatDateShort } from '../../utils/constants';
import api from '../../utils/api';

const ALL_STATUSES = ['', 'pending', 'confirmed', 'completed', 'cancelled'];
const ACTIONS = [
  { status:'confirmed', label:'Confirmer',  color:'bg-blue-500  hover:bg-blue-600 text-white' },
  { status:'completed', label:'Terminer',   color:'bg-green-500 hover:bg-green-600 text-white' },
  { status:'cancelled', label:'Annuler',    color:'bg-red-500   hover:bg-red-600   text-white' },
];

export default function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [status,       setStatus]       = useState('');
  const [search,       setSearch]       = useState('');
  const [loading,      setLoading]      = useState(true);
  const [selected,     setSelected]     = useState(null);
  const [page,         setPage]         = useState(1);
  const [pages,        setPages]        = useState(1);

  const fetch = useCallback(() => {
    setLoading(true);
    const q = new URLSearchParams({ page, limit: 15 });
    if (status) q.set('status', status);
    api.get(`/reservations?${q}`)
      .then(r => { setReservations(r.data.reservations); setPages(r.data.pages); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [status, page]);

  useEffect(() => { fetch(); }, [fetch]);

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/reservations/${id}`, { status: newStatus });
      toast.success('Statut mis à jour');
      setSelected(null);
      fetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    }
  };

  const filtered = search
    ? reservations.filter(r =>
        `${r.clientFirstName} ${r.clientLastName} ${r.serviceName}`.toLowerCase().includes(search.toLowerCase())
      )
    : reservations;

  return (
    <AdminLayout title="Gestion des réservations">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Rechercher client, service…" value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {ALL_STATUSES.map(s => (
            <button key={s} onClick={() => { setStatus(s); setPage(1); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                status === s ? 'bg-gold text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-gold hover:text-gold'
              }`}>
              {s ? STATUS_LABELS[s] : 'Toutes'}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-beige">
                {['#','Client','Service','Date','Heure','Employé','Montant','Statut','Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={9} className="py-16 text-center">
                  <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
                </td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={9} className="py-16 text-center text-gray-400">Aucune réservation trouvée</td></tr>
              ) : filtered.map(r => (
                <motion.tr key={r.id} initial={{ opacity:0 }} animate={{ opacity:1 }}
                  className="hover:bg-beige/30 transition-colors cursor-pointer"
                  onClick={() => setSelected(r)}>
                  <td className="px-4 py-3 text-gray-400 font-mono text-xs">#{r.id}</td>
                  <td className="px-4 py-3 font-medium text-spa-black whitespace-nowrap">{r.clientFirstName} {r.clientLastName}</td>
                  <td className="px-4 py-3 text-gray-600 max-w-[160px] truncate">{r.serviceName}</td>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{formatDateShort(r.date)}</td>
                  <td className="px-4 py-3 text-gray-500">{r.startTime?.slice(0,5)}</td>
                  <td className="px-4 py-3 text-gray-500">{r.employeeFirstName || '—'}</td>
                  <td className="px-4 py-3 font-medium text-gold">{r.totalPrice} MAD</td>
                  <td className="px-4 py-3"><span className={STATUS_CLASSES[r.status]}>{STATUS_LABELS[r.status]}</span></td>
                  <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                    <div className="flex gap-1">
                      {ACTIONS.filter(a => a.status !== r.status && r.status !== 'cancelled' && r.status !== 'completed').map(a => (
                        <button key={a.status} onClick={() => updateStatus(r.id, a.status)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium ${a.color} transition-colors`}>
                          {a.label}
                        </button>
                      ))}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
            <button disabled={page === 1} onClick={() => setPage(p => p-1)} className="btn-ghost text-sm disabled:opacity-40">‹ Précédent</button>
            <span className="text-sm text-gray-500">Page {page} / {pages}</span>
            <button disabled={page === pages} onClick={() => setPage(p => p+1)} className="btn-ghost text-sm disabled:opacity-40">Suivant ›</button>
          </div>
        )}
      </div>

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Réservation #${selected?.id}`} size="md">
        {selected && (
          <div className="space-y-4">
            {[
              { label:'Client',     value:`${selected.clientFirstName} ${selected.clientLastName}` },
              { label:'Email',      value: selected.clientEmail },
              { label:'Service',    value: selected.serviceName },
              { label:'Date',       value: formatDateShort(selected.date) },
              { label:'Heure',      value: `${selected.startTime?.slice(0,5)} – ${selected.endTime?.slice(0,5)}` },
              { label:'Thérapeute', value: selected.employeeFirstName ? `${selected.employeeFirstName} ${selected.employeeLastName}` : 'Non assigné' },
              { label:'Montant',    value: `${selected.totalPrice} MAD` },
              { label:'Notes',      value: selected.notes || '—' },
            ].map(row => (
              <div key={row.label} className="flex gap-3 py-2 border-b border-gray-100 last:border-0">
                <span className="text-gray-400 text-sm w-24 shrink-0">{row.label}</span>
                <span className="text-spa-black text-sm font-medium">{row.value}</span>
              </div>
            ))}

            <div className="pt-2">
              <p className="text-sm font-medium text-gray-700 mb-2">Changer le statut :</p>
              <div className="flex gap-2 flex-wrap">
                {ACTIONS.map(a => (
                  <button key={a.status} onClick={() => updateStatus(selected.id, a.status)}
                    disabled={selected.status === a.status || ['cancelled','completed'].includes(selected.status)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium ${a.color} disabled:opacity-40 disabled:cursor-not-allowed transition-colors`}>
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
