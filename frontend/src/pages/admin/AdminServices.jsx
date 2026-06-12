import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Clock, Search } from 'lucide-react';
import { toast } from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import Modal from '../../components/ui/Modal';
import api from '../../utils/api';

const EMPTY = { categoryId:'', name:'', description:'', duration:60, price:0, emoji:'💆', isActive:1 };

export default function AdminServices() {
  const [services,    setServices]    = useState([]);
  const [categories,  setCategories]  = useState([]);
  const [modal,       setModal]       = useState(false);
  const [editing,     setEditing]     = useState(null);
  const [form,        setForm]        = useState(EMPTY);
  const [search,      setSearch]      = useState('');
  const [loading,     setLoading]     = useState(false);

  const fetchAll = () => {
    api.get('/services').then(r => setServices(r.data)).catch(() => {});
    api.get('/services/categories').then(r => setCategories(r.data)).catch(() => {});
  };
  useEffect(() => { fetchAll(); }, []);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit   = s => { setEditing(s); setForm({ ...s }); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== undefined && v !== null) fd.append(k, v); });
      if (editing) { await api.put(`/services/${editing.id}`, fd, { headers:{ 'Content-Type':'multipart/form-data' } }); toast.success('Service mis à jour'); }
      else         { await api.post('/services', fd, { headers:{ 'Content-Type':'multipart/form-data' } }); toast.success('Service créé'); }
      setModal(false);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Désactiver ce service ?')) return;
    try {
      await api.delete(`/services/${id}`);
      toast.success('Service désactivé');
      fetchAll();
    } catch { toast.error('Erreur'); }
  };

  const filtered = services.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    (s.categoryName || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Gestion des services">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Rechercher un service…" value={search}
            onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
        <button onClick={openCreate} className="btn-gold whitespace-nowrap">
          <Plus className="w-4 h-4" /> Nouveau service
        </button>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.04 }}
            className="bg-white rounded-2xl shadow-card overflow-hidden group">
            <div className="h-28 flex items-center justify-center text-6xl relative"
                 style={{ background:`linear-gradient(135deg, hsl(${i*41}%,35%,90%), hsl(${i*41+25}%,30%,85%))` }}>
              {s.emoji}
              {!s.isActive && (
                <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-400">Désactivé</span>
                </div>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-serif font-semibold text-spa-black leading-tight">{s.name}</h3>
                <div className="flex gap-1 ml-2 shrink-0">
                  <button onClick={() => openEdit(s)} className="p-1.5 hover:bg-beige rounded-lg transition-colors">
                    <Pencil className="w-3.5 h-3.5 text-gold" />
                  </button>
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                  </button>
                </div>
              </div>
              {s.categoryName && <p className="text-xs text-gold mb-2">{s.categoryName}</p>}
              <p className="text-gray-500 text-xs line-clamp-2 mb-3">{s.description}</p>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="w-3 h-3" /> {s.duration} min
                </span>
                <span className="font-serif font-bold text-gold">{s.price} MAD</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Form Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Modifier le service' : 'Nouveau service'} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Nom *</label>
              <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" />
            </div>
            <div>
              <label className="label">Emoji</label>
              <input type="text" value={form.emoji} onChange={e => setForm(f => ({ ...f, emoji: e.target.value }))} className="input-field" maxLength={4} />
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="input-field resize-none" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="label">Catégorie</label>
              <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))} className="input-field">
                <option value="">— Aucune —</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Durée (minutes) *</label>
              <input type="number" required min={15} step={15} value={form.duration}
                onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} className="input-field" />
            </div>
            <div>
              <label className="label">Prix (MAD) *</label>
              <input type="number" required min={0} value={form.price}
                onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="input-field" />
            </div>
          </div>
          <div>
            <label className="label">Image</label>
            <input type="file" accept="image/*" onChange={e => setForm(f => ({ ...f, image: e.target.files[0] }))} className="input-field" />
          </div>
          {editing && (
            <div className="flex items-center gap-2">
              <input type="checkbox" id="isActive" checked={!!form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked ? 1 : 0 }))} />
              <label htmlFor="isActive" className="text-sm text-gray-700">Service actif</label>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="btn-ghost flex-1">Annuler</button>
            <button type="submit" disabled={loading} className="btn-gold flex-1 disabled:opacity-60">
              {loading ? 'Enregistrement…' : editing ? 'Mettre à jour' : 'Créer le service'}
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}
