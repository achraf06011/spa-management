import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Search, Package } from 'lucide-react';
import { toast } from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import Modal from '../../components/ui/Modal';
import api from '../../utils/api';

const EMPTY = { categoryId:'', name:'', description:'', price:0, stock:0 };

export default function AdminProducts() {
  const [products,    setProducts]    = useState([]);
  const [categories,  setCategories]  = useState([]);
  const [modal,       setModal]       = useState(false);
  const [stockModal,  setStockModal]  = useState(null);
  const [editing,     setEditing]     = useState(null);
  const [form,        setForm]        = useState(EMPTY);
  const [newStock,    setNewStock]    = useState(0);
  const [search,      setSearch]      = useState('');
  const [loading,     setLoading]     = useState(false);

  const fetchAll = () => {
    api.get('/products?active=all').then(r => setProducts(r.data)).catch(() => {});
    api.get('/products/categories').then(r => setCategories(r.data)).catch(() => {});
  };
  useEffect(() => { fetchAll(); }, []);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit   = p => { setEditing(p); setForm({ ...p }); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => { if (v !== undefined) fd.append(k, v); });
      if (editing) { await api.put(`/products/${editing.id}`, fd, { headers:{ 'Content-Type':'multipart/form-data' } }); toast.success('Produit mis à jour'); }
      else         { await api.post('/products', fd, { headers:{ 'Content-Type':'multipart/form-data' } }); toast.success('Produit créé'); }
      setModal(false);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  const handleStockUpdate = async () => {
    try {
      await api.patch(`/products/${stockModal.id}/stock`, { stock: newStock });
      toast.success('Stock mis à jour');
      setStockModal(null);
      fetchAll();
    } catch { toast.error('Erreur'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Désactiver ce produit ?')) return;
    try { await api.delete(`/products/${id}`); toast.success('Produit désactivé'); fetchAll(); }
    catch { toast.error('Erreur'); }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const stockColor = (s) => s <= 5 ? 'text-red-500' : s <= 15 ? 'text-amber-500' : 'text-green-500';

  return (
    <AdminLayout title="Gestion des produits">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Rechercher un produit…" value={search}
            onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
        <button onClick={openCreate} className="btn-gold whitespace-nowrap"><Plus className="w-4 h-4" /> Nouveau produit</button>
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-beige">
                {['Produit','Catégorie','Prix','Stock','Statut','Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p, i) => (
                <motion.tr key={p.id} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.03 }}
                  className="hover:bg-beige/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                        <Package className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <p className="font-medium text-spa-black">{p.name}</p>
                        <p className="text-gray-400 text-xs line-clamp-1">{p.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.categoryName || '—'}</td>
                  <td className="px-4 py-3 font-serif font-bold text-gold">{p.price} MAD</td>
                  <td className="px-4 py-3">
                    <button onClick={() => { setStockModal(p); setNewStock(p.stock); }}
                      className={`font-bold ${stockColor(p.stock)} hover:underline`}>
                      {p.stock} unités
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <span className={p.isActive ? 'badge bg-green-100 text-green-700' : 'badge bg-gray-100 text-gray-500'}>
                      {p.isActive ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-beige rounded-lg transition-colors">
                        <Pencil className="w-3.5 h-3.5 text-gold" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="py-12 text-center text-gray-400">Aucun produit</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Modifier le produit' : 'Nouveau produit'} size="md">
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="label">Nom *</label>
            <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" /></div>
          <div><label className="label">Catégorie</label>
            <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))} className="input-field">
              <option value="">— Aucune —</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div><label className="label">Description</label>
            <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="input-field resize-none" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Prix (MAD) *</label>
              <input type="number" required min={0} step={0.01} value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="input-field" /></div>
            <div><label className="label">Stock initial</label>
              <input type="number" min={0} value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} className="input-field" /></div>
          </div>
          <div><label className="label">Image</label>
            <input type="file" accept="image/*" onChange={e => setForm(f => ({ ...f, image: e.target.files[0] }))} className="input-field" /></div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="btn-ghost flex-1">Annuler</button>
            <button type="submit" disabled={loading} className="btn-gold flex-1 disabled:opacity-60">
              {loading ? 'Enregistrement…' : editing ? 'Mettre à jour' : 'Créer'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Stock Modal */}
      <Modal open={!!stockModal} onClose={() => setStockModal(null)} title="Mettre à jour le stock" size="sm">
        {stockModal && (
          <div className="space-y-4">
            <p className="text-gray-600 text-sm">Ajuster le stock de <strong>{stockModal.name}</strong></p>
            <div>
              <label className="label">Nouveau stock</label>
              <input type="number" min={0} value={newStock} onChange={e => setNewStock(Number(e.target.value))} className="input-field" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStockModal(null)} className="btn-ghost flex-1">Annuler</button>
              <button onClick={handleStockUpdate} className="btn-gold flex-1">Confirmer</button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
