import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Search, Phone, Mail } from 'lucide-react';
import { toast } from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import Modal from '../../components/ui/Modal';
import api from '../../utils/api';

const EMPTY = { firstName:'', lastName:'', email:'', phone:'', specialty:'', bio:'', serviceIds:'[]' };

export default function AdminEmployees() {
  const [employees, setEmployees] = useState([]);
  const [services,  setServices]  = useState([]);
  const [modal,     setModal]     = useState(false);
  const [editing,   setEditing]   = useState(null);
  const [form,      setForm]      = useState(EMPTY);
  const [selSvcs,   setSelSvcs]   = useState([]);
  const [search,    setSearch]    = useState('');
  const [loading,   setLoading]   = useState(false);

  const fetchAll = () => {
    api.get('/employees/admin/all').then(r => setEmployees(r.data)).catch(() => {});
    api.get('/services').then(r => setServices(r.data)).catch(() => {});
  };
  useEffect(() => { fetchAll(); }, []);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setSelSvcs([]); setModal(true); };
  const openEdit   = e => {
    setEditing(e);
    setForm({ firstName:e.firstName, lastName:e.lastName, email:e.email, phone:e.phone||'', specialty:e.specialty||'', bio:e.bio||'' });
    setSelSvcs(e.services?.map(s => String(s.id)) || []);
    setModal(true);
  };

  const toggleService = (id) =>
    setSelSvcs(prev => prev.includes(String(id)) ? prev.filter(s => s !== String(id)) : [...prev, String(id)]);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => fd.append(k, v));
      fd.append('serviceIds', JSON.stringify(selSvcs.map(Number)));
      if (form.photo) fd.append('photo', form.photo);
      if (editing) { await api.put(`/employees/${editing.id}`, fd, { headers:{ 'Content-Type':'multipart/form-data' } }); toast.success('Employé mis à jour'); }
      else         { await api.post('/employees', fd, { headers:{ 'Content-Type':'multipart/form-data' } }); toast.success('Employé créé'); }
      setModal(false);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Désactiver cet employé ?')) return;
    try { await api.delete(`/employees/${id}`); toast.success('Employé désactivé'); fetchAll(); }
    catch { toast.error('Erreur'); }
  };

  const filtered = employees.filter(e =>
    `${e.firstName} ${e.lastName} ${e.specialty}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Gestion des employés">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Rechercher un employé…" value={search}
            onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
        <button onClick={openCreate} className="btn-gold whitespace-nowrap">
          <Plus className="w-4 h-4" /> Nouvel employé
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((emp, i) => (
          <motion.div key={emp.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }}
            className="bg-white rounded-2xl shadow-card p-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center text-white font-serif text-xl font-bold shrink-0">
                {emp.firstName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif font-semibold text-spa-black truncate">{emp.firstName} {emp.lastName}</h3>
                <p className="text-gold text-xs">{emp.specialty}</p>
                {!emp.isActive && <span className="text-xs text-red-400">Désactivé</span>}
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => openEdit(emp)} className="p-1.5 hover:bg-beige rounded-lg transition-colors">
                  <Pencil className="w-3.5 h-3.5 text-gold" />
                </button>
                <button onClick={() => handleDelete(emp.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-3.5 h-3.5 text-red-400" />
                </button>
              </div>
            </div>
            {emp.bio && <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{emp.bio}</p>}
            <div className="space-y-1">
              {emp.email && <p className="flex items-center gap-2 text-xs text-gray-400"><Mail className="w-3 h-3" /> {emp.email}</p>}
              {emp.phone && <p className="flex items-center gap-2 text-xs text-gray-400"><Phone className="w-3 h-3" /> {emp.phone}</p>}
            </div>
            {emp.services?.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {emp.services.map(s => (
                  <span key={s.id} className="px-2 py-0.5 bg-gold/10 text-gold rounded-full text-xs">{s.name}</span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Modifier l\'employé' : 'Nouvel employé'} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">Prénom *</label>
              <input type="text" required value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} className="input-field" /></div>
            <div><label className="label">Nom *</label>
              <input type="text" required value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} className="input-field" /></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">Email *</label>
              <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field" /></div>
            <div><label className="label">Téléphone</label>
              <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-field" /></div>
          </div>
          <div><label className="label">Spécialité</label>
            <input type="text" value={form.specialty} onChange={e => setForm(f => ({ ...f, specialty: e.target.value }))} className="input-field" /></div>
          <div><label className="label">Biographie</label>
            <textarea rows={3} value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} className="input-field resize-none" /></div>
          <div><label className="label">Photo</label>
            <input type="file" accept="image/*" onChange={e => setForm(f => ({ ...f, photo: e.target.files[0] }))} className="input-field" /></div>
          <div>
            <label className="label">Services maîtrisés</label>
            <div className="flex flex-wrap gap-2 p-3 bg-beige rounded-xl">
              {services.map(s => (
                <button type="button" key={s.id} onClick={() => toggleService(s.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selSvcs.includes(String(s.id)) ? 'bg-gold text-white' : 'bg-white text-gray-600 border border-gray-200'
                  }`}>
                  {s.emoji} {s.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="btn-ghost flex-1">Annuler</button>
            <button type="submit" disabled={loading} className="btn-gold flex-1 disabled:opacity-60">
              {loading ? 'Enregistrement…' : editing ? 'Mettre à jour' : 'Créer'}
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}
