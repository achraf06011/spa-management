import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Calendar, Clock, User, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const STEPS = ['Service', 'Date & Heure', 'Thérapeute', 'Confirmation'];

export default function Booking() {
  const [searchParams]  = useSearchParams();
  const navigate        = useNavigate();
  const { user }        = useAuth();

  const [step,      setStep]      = useState(0);
  const [services,  setServices]  = useState([]);
  const [employees, setEmployees] = useState([]);
  const [slots,     setSlots]     = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [success,   setSuccess]   = useState(false);

  const [form, setForm] = useState({
    serviceId:  searchParams.get('service') || '',
    date:       '',
    time:       '',
    employeeId: '',
    notes:      '',
  });

  const selectedService  = services.find(s => String(s.id) === String(form.serviceId));
  const selectedEmployee = employees.find(e => String(e.id) === String(form.employeeId));
  const selectedSlot     = slots.find(s => s.time === form.time && String(s.employeeId) === String(form.employeeId));

  useEffect(() => {
    api.get('/services').then(r => setServices(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!form.serviceId || !form.date) { setSlots([]); return; }
    setLoading(true);
    api.get(`/employees/available-slots?serviceId=${form.serviceId}&date=${form.date}`)
      .then(r => setSlots(r.data))
      .catch(() => setSlots([]))
      .finally(() => setLoading(false));
  }, [form.serviceId, form.date]);

  useEffect(() => {
    api.get('/employees').then(r => setEmployees(r.data)).catch(() => {});
  }, []);

  const minDate = new Date().toISOString().split('T')[0];

  const canNext = () => {
    if (step === 0) return !!form.serviceId;
    if (step === 1) return !!form.date && !!form.time;
    if (step === 2) return true;
    return true;
  };

  const handleSubmit = async () => {
    if (!user) { navigate('/login?redirect=/booking'); return; }
    setLoading(true);
    try {
      await api.post('/reservations', {
        serviceId:  form.serviceId,
        employeeId: form.employeeId || null,
        date:       form.date,
        startTime:  form.time,
        notes:      form.notes,
      });
      setSuccess(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la réservation');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-beige pt-20">
          <motion.div
            initial={{ scale:0.8, opacity:0 }} animate={{ scale:1, opacity:1 }}
            className="bg-white rounded-3xl shadow-luxury p-12 max-w-md w-full mx-4 text-center"
          >
            <motion.div
              initial={{ scale:0 }} animate={{ scale:1 }} transition={{ delay:0.2, type:'spring' }}
              className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-green-500" />
            </motion.div>
            <h2 className="font-serif text-3xl font-bold text-spa-black mb-3">Réservation confirmée !</h2>
            <p className="text-gray-500 mb-2">Votre soin <strong className="text-gold">{selectedService?.name}</strong> est réservé.</p>
            <p className="text-gray-500 text-sm mb-8">Un email de confirmation vous sera envoyé. Notre équipe vous contactera pour confirmer votre créneau.</p>
            <div className="space-y-3">
              <button onClick={() => navigate('/client/bookings')} className="btn-gold w-full">Mes réservations</button>
              <button onClick={() => navigate('/')} className="btn-ghost w-full">Retour à l'accueil</button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-16 bg-spa-black relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Réservation</p>
          <h1 className="text-5xl font-serif font-bold text-white mb-4">Prenez soin de vous</h1>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>
      </section>

      <section className="py-12 bg-beige min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-4">

          {/* Progress */}
          <div className="flex items-center justify-between mb-10">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  i < step ? 'bg-green-500 text-white' : i === step ? 'bg-gold text-white shadow-gold' : 'bg-gray-200 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${i === step ? 'text-gold' : 'text-gray-400'}`}>{s}</span>
                {i < STEPS.length - 1 && <div className={`h-0.5 w-8 sm:w-16 mx-1 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-30 }}
              className="bg-white rounded-3xl shadow-card p-8"
            >

              {/* Step 0: Choose service */}
              {step === 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-bold text-spa-black mb-6">Choisissez votre soin</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setForm(f => ({ ...f, serviceId: String(s.id), time:'', employeeId:'' }))}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          String(form.serviceId) === String(s.id)
                            ? 'border-gold bg-gold/5 shadow-gold'
                            : 'border-gray-200 hover:border-gold/50'
                        }`}
                      >
                        <span className="text-3xl">{s.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-spa-black text-sm">{s.name}</p>
                          <p className="text-gray-400 text-xs">{s.duration} min • {s.price} MAD</p>
                        </div>
                        {String(form.serviceId) === String(s.id) && (
                          <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Date & Time */}
              {step === 1 && (
                <div>
                  <h2 className="font-serif text-2xl font-bold text-spa-black mb-6">Choisissez votre créneau</h2>
                  <div className="mb-6">
                    <label className="label">Date</label>
                    <input type="date" min={minDate}
                      value={form.date}
                      onChange={e => setForm(f => ({ ...f, date: e.target.value, time:'', employeeId:'' }))}
                      className="input-field"
                    />
                  </div>

                  {form.date && (
                    <div>
                      <label className="label">Créneaux disponibles</label>
                      {loading ? (
                        <div className="flex items-center justify-center py-8">
                          <div className="w-8 h-8 border-3 border-gold border-t-transparent rounded-full animate-spin" />
                        </div>
                      ) : slots.length === 0 ? (
                        <p className="text-center py-8 text-gray-400">Aucun créneau disponible pour cette date. Choisissez une autre date.</p>
                      ) : (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {[...new Set(slots.map(s => s.time))].map(t => (
                            <button
                              key={t}
                              onClick={() => setForm(f => ({ ...f, time: t }))}
                              className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                                form.time === t ? 'border-gold bg-gold/10 text-gold' : 'border-gray-200 hover:border-gold/50'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Employee */}
              {step === 2 && (
                <div>
                  <h2 className="font-serif text-2xl font-bold text-spa-black mb-6">Choisissez votre thérapeute</h2>
                  <div className="space-y-3 mb-6">
                    <button
                      onClick={() => setForm(f => ({ ...f, employeeId: '' }))}
                      className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                        !form.employeeId ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold/50'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <p className="font-semibold text-spa-black">Pas de préférence</p>
                        <p className="text-gray-400 text-xs">Le meilleur thérapeute disponible sera assigné</p>
                      </div>
                    </button>

                    {employees.map(e => (
                      <button
                        key={e.id}
                        onClick={() => setForm(f => ({ ...f, employeeId: String(e.id) }))}
                        className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                          String(form.employeeId) === String(e.id) ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold/50'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-white font-bold shrink-0">
                          {e.firstName[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-spa-black">{e.firstName} {e.lastName}</p>
                          <p className="text-gold text-xs">{e.specialty}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="label">Notes (optionnel)</label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                      placeholder="Allergies, préférences particulières…"
                      className="input-field resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Confirm */}
              {step === 3 && (
                <div>
                  <h2 className="font-serif text-2xl font-bold text-spa-black mb-6">Récapitulatif</h2>
                  <div className="space-y-4 mb-8">
                    {[
                      { icon: Sparkles, label:'Soin',       value: selectedService?.name },
                      { icon: Calendar, label:'Date',       value: form.date ? new Date(form.date).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}) : '' },
                      { icon: Clock,    label:'Heure',      value: form.time },
                      { icon: User,     label:'Thérapeute', value: selectedEmployee ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}` : 'Au choix du spa' },
                    ].map(row => (
                      <div key={row.label} className="flex items-center gap-4 p-4 bg-beige rounded-xl">
                        <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                          <row.icon className="w-4 h-4 text-gold" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-400">{row.label}</p>
                          <p className="font-semibold text-spa-black">{row.value}</p>
                        </div>
                      </div>
                    ))}

                    <div className="flex items-center justify-between p-4 bg-gold/10 rounded-xl border border-gold/20">
                      <span className="font-semibold text-spa-black">Total</span>
                      <span className="font-serif text-2xl font-bold text-gold">{selectedService?.price} MAD</span>
                    </div>
                  </div>

                  {!user && (
                    <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800">
                      Vous devez être connecté pour confirmer. <button onClick={() => navigate('/login?redirect=/booking')} className="underline font-medium">Se connecter</button>
                    </div>
                  )}
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              className="btn-ghost disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" /> Précédent
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={!canNext()}
                className="btn-gold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Suivant <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading || !user}
                className="btn-gold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? 'Réservation…' : 'Confirmer la réservation'} <CheckCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
