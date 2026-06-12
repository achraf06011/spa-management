import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, X, Star, Filter } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WhatsAppButton from '../../components/WhatsAppButton';
import Modal from '../../components/ui/Modal';
import StarRating from '../../components/ui/StarRating';
import { STATUS_LABELS, STATUS_CLASSES, formatDate } from '../../utils/constants';
import api from '../../utils/api';

const FILTERS = ['Toutes', 'En attente', 'Confirmées', 'Terminées', 'Annulées'];
const STATUS_MAP = { 'Toutes':'', 'En attente':'pending', 'Confirmées':'confirmed', 'Terminées':'completed', 'Annulées':'cancelled' };

export default function MyBookings() {
  const [reservations, setReservations] = useState([]);
  const [filter,       setFilter]       = useState('Toutes');
  const [loading,      setLoading]      = useState(true);
  const [cancelId,     setCancelId]     = useState(null);
  const [reviewModal,  setReviewModal]  = useState(null);
  const [review,       setReview]       = useState({ rating:5, comment:'' });

  const fetchReservations = () => {
    const status = STATUS_MAP[filter];
    api.get(`/reservations${status ? `?status=${status}` : ''}`)
      .then(r => setReservations(r.data.reservations))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchReservations(); }, [filter]);

  const handleCancel = async () => {
    try {
      await api.patch(`/reservations/${cancelId}/cancel`);
      toast.success('Réservation annulée');
      setCancelId(null);
      fetchReservations();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    }
  };

  const handleReview = async () => {
    try {
      await api.post('/reviews', {
        serviceId:     reviewModal.serviceId,
        reservationId: reviewModal.id,
        rating:        review.rating,
        comment:       review.comment,
      });
      toast.success('Avis publié, merci !');
      setReviewModal(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la publication');
    }
  };

  return (
    <div className="min-h-screen bg-beige">
      <Navbar />

      <section className="pt-24 pb-8 bg-spa-black relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-8">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-2">Espace Client</p>
          <h1 className="font-serif text-4xl font-bold text-white">Mes Réservations</h1>
          <p className="text-gray-400 mt-2">Gérez et suivez tous vos rendez-vous bien-être.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                filter === f ? 'bg-gold text-white shadow-gold' : 'bg-white text-gray-600 border border-gray-200 hover:border-gold hover:text-gold'
              }`}>
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : reservations.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-card p-12 text-center">
            <span className="text-5xl mb-4 block">📅</span>
            <h3 className="font-serif text-xl font-semibold text-spa-black mb-2">Aucune réservation</h3>
            <p className="text-gray-400 text-sm">Aucune réservation ne correspond à ce filtre.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {reservations.map((r, i) => (
              <motion.div key={r.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.05 }}
                className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-serif text-lg font-semibold text-spa-black">{r.serviceName}</h3>
                        <span className={STATUS_CLASSES[r.status]}>{STATUS_LABELS[r.status]}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-gold" /> {formatDate(r.date)}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gold" /> {r.startTime?.slice(0,5)} – {r.endTime?.slice(0,5)}</span>
                        {r.employeeFirstName && (
                          <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-gold" /> {r.employeeFirstName} {r.employeeLastName}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-serif text-xl font-bold text-gold">{r.totalPrice} MAD</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                    {['pending','confirmed'].includes(r.status) && (
                      <button onClick={() => setCancelId(r.id)}
                        className="flex items-center gap-1.5 text-sm text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors">
                        <X className="w-4 h-4" /> Annuler
                      </button>
                    )}
                    {r.status === 'completed' && (
                      <button onClick={() => { setReviewModal(r); setReview({ rating:5, comment:'' }); }}
                        className="flex items-center gap-1.5 text-sm text-gold hover:bg-gold/10 px-3 py-1.5 rounded-lg transition-colors">
                        <Star className="w-4 h-4" /> Laisser un avis
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Cancel modal */}
      <Modal open={!!cancelId} onClose={() => setCancelId(null)} title="Annuler la réservation" size="sm">
        <div className="text-center py-2">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <X className="w-8 h-8 text-red-500" />
          </div>
          <p className="text-gray-600 mb-6">Êtes-vous sûr de vouloir annuler cette réservation ? Cette action est irréversible.</p>
          <div className="flex gap-3">
            <button onClick={() => setCancelId(null)} className="btn-ghost flex-1">Garder</button>
            <button onClick={handleCancel} className="flex-1 bg-red-500 text-white rounded-full py-2.5 text-sm font-medium hover:bg-red-600 transition-colors">
              Confirmer l'annulation
            </button>
          </div>
        </div>
      </Modal>

      {/* Review modal */}
      <Modal open={!!reviewModal} onClose={() => setReviewModal(null)} title="Laisser un avis" size="sm">
        <div className="space-y-4">
          <p className="text-gray-500 text-sm">Comment s'est passé votre soin <strong className="text-spa-black">{reviewModal?.serviceName}</strong> ?</p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Note :</span>
            <StarRating rating={review.rating} size="lg" interactive onChange={r => setReview(v => ({ ...v, rating: r }))} />
            <span className="text-gold font-bold">{review.rating}/5</span>
          </div>
          <div>
            <label className="label">Votre commentaire</label>
            <textarea rows={4} value={review.comment}
              onChange={e => setReview(v => ({ ...v, comment: e.target.value }))}
              placeholder="Décrivez votre expérience…" className="input-field resize-none" />
          </div>
          <button onClick={handleReview} className="btn-gold w-full">
            Publier mon avis
          </button>
        </div>
      </Modal>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
