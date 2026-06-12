import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Sparkles, UserPlus, Mail, RefreshCw, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../utils/api';

export default function Register() {
  const navigate = useNavigate();
  const [showPwd,  setShowPwd]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [sent,     setSent]     = useState(false);       // email sent state
  const [sentTo,   setSentTo]   = useState('');
  const [resending,setResending]= useState(false);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', password:'' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Le mot de passe doit faire au moins 6 caractères'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      setSentTo(form.email);
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await api.post('/auth/resend-verification', { email: sentTo });
      toast.success('Email renvoyé !');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-beige flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
          className="bg-white rounded-3xl shadow-luxury overflow-hidden"
        >
          {/* Header */}
          <div className="bg-spa-black px-8 py-10 text-center">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-xl text-white">SPA <span className="text-gold">Luxury</span></span>
            </Link>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="sent" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}>
                  <h1 className="font-serif text-3xl font-bold text-white mb-1">Vérifiez votre email</h1>
                  <p className="text-gray-400 text-sm">Un lien d'activation a été envoyé</p>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}>
                  <h1 className="font-serif text-3xl font-bold text-white mb-1">Rejoignez-nous</h1>
                  <p className="text-gray-400 text-sm">Créez votre espace bien-être personnel</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="px-8 py-8">
            <AnimatePresence mode="wait">
              {/* ── Email sent screen ── */}
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
                  className="text-center"
                >
                  {/* Animated envelope */}
                  <motion.div
                    animate={{ y:[-4, 4, -4] }} transition={{ duration:2.5, repeat:Infinity }}
                    className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5"
                  >
                    <Mail className="w-10 h-10 text-gold" />
                  </motion.div>

                  <h2 className="font-serif text-xl font-bold text-spa-black mb-2">
                    Consultez votre boîte mail !
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-1">
                    Nous avons envoyé un lien d'activation à :
                  </p>
                  <p className="font-semibold text-gold mb-5 text-sm">{sentTo}</p>

                  {/* Steps */}
                  <div className="space-y-3 mb-6 text-left">
                    {[
                      'Ouvrez l\'email de SPA Luxury dans votre boîte mail',
                      'Cliquez sur le bouton « Vérifier mon adresse email »',
                      'Connectez-vous et profitez de vos soins !',
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-beige rounded-xl">
                        <div className="w-5 h-5 rounded-full bg-gold text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                          {i + 1}
                        </div>
                        <p className="text-sm text-gray-600">{step}</p>
                      </div>
                    ))}
                  </div>

                  {/* Resend */}
                  <div className="border-t border-gray-100 pt-5">
                    <p className="text-gray-400 text-xs mb-3">Vous n'avez pas reçu l'email ?</p>
                    <button
                      onClick={handleResend}
                      disabled={resending}
                      className="flex items-center gap-2 mx-auto text-sm text-gold font-medium hover:underline disabled:opacity-50"
                    >
                      <RefreshCw className={`w-4 h-4 ${resending ? 'animate-spin' : ''}`} />
                      {resending ? 'Envoi en cours…' : 'Renvoyer l\'email'}
                    </button>
                  </div>

                  <button
                    onClick={() => navigate('/login')}
                    className="btn-gold w-full mt-5"
                  >
                    Aller à la connexion
                  </button>
                </motion.div>
              ) : (
              /* ── Registration form ── */
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Prénom *</label>
                      <input type="text" required value={form.firstName}
                        onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                        placeholder="Sophie" className="input-field" />
                    </div>
                    <div>
                      <label className="label">Nom *</label>
                      <input type="text" required value={form.lastName}
                        onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                        placeholder="Martin" className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Email *</label>
                    <input type="email" required value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="votre@email.com" className="input-field" />
                  </div>
                  <div>
                    <label className="label">Téléphone</label>
                    <input type="tel" value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="+212 6 00 00 00 00" className="input-field" />
                  </div>
                  <div>
                    <label className="label">Mot de passe *</label>
                    <div className="relative">
                      <input type={showPwd ? 'text' : 'password'} required minLength={6}
                        value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                        placeholder="Minimum 6 caractères" className="input-field pr-10" />
                      <button type="button" onClick={() => setShowPwd(!showPwd)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold">
                        {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Minimum 6 caractères</p>
                  </div>

                  <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 mt-2 disabled:opacity-60">
                    {loading ? 'Création du compte…' : <><UserPlus className="w-4 h-4" /> Créer mon compte</>}
                  </button>

                  <p className="text-center text-sm text-gray-500 mt-4">
                    Déjà un compte ?{' '}
                    <Link to="/login" className="text-gold font-medium hover:underline">Se connecter</Link>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
