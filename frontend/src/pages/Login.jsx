import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Sparkles, LogIn, Mail, RefreshCw } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function Login() {
  const { login }          = useAuth();
  const navigate           = useNavigate();
  const [params]           = useSearchParams();
  const redirect           = params.get('redirect') || null;

  const [form,        setForm]        = useState({ email:'', password:'' });
  const [showPwd,     setShowPwd]     = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [unverified,  setUnverified]  = useState(null); // email string when unverified
  const [resending,   setResending]   = useState(false);

  const fill = (email, pwd) => setForm({ email, password: pwd });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setUnverified(null);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Bienvenue, ${user.firstName} !`);
      if (redirect) navigate(redirect);
      else if (user.role === 'admin') navigate('/admin');
      else navigate('/client');
    } catch (err) {
      const data = err.response?.data;
      if (data?.requiresVerification) {
        setUnverified(data.email || form.email);
      } else {
        toast.error(data?.message || 'Erreur de connexion');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await api.post('/auth/resend-verification', { email: unverified });
      toast.success('Email de vérification renvoyé !');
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
            <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-xl text-white">SPA <span className="text-gold">Luxury</span></span>
            </Link>
            <h1 className="font-serif text-3xl font-bold text-white mb-1">Bon retour !</h1>
            <p className="text-gray-400 text-sm">Connectez-vous à votre espace bien-être</p>
          </div>

          <div className="px-8 py-8">

            {/* ── Unverified email warning ── */}
            <AnimatePresence>
              {unverified && (
                <motion.div
                  initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }}
                  className="mb-5 overflow-hidden"
                >
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-amber-800 text-sm">Email non vérifié</p>
                        <p className="text-amber-600 text-xs mt-0.5">
                          Vérifiez votre boîte mail pour <strong>{unverified}</strong> et cliquez sur le lien d'activation.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleResend}
                      disabled={resending}
                      className="flex items-center gap-1.5 text-xs font-medium text-amber-700 hover:underline disabled:opacity-50 ml-11"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                      {resending ? 'Envoi…' : 'Renvoyer l\'email de vérification'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Demo accounts */}
            <div className="mb-6 p-4 bg-beige rounded-xl border border-beige-dark">
              <p className="text-xs text-gray-500 mb-2 font-medium">Comptes de démonstration :</p>
              <div className="flex gap-2">
                <button onClick={() => fill('admin@spaluxury.com','password')}
                  className="flex-1 text-xs py-1.5 px-3 rounded-lg bg-spa-black text-white hover:bg-gray-800 transition-colors">
                  Admin
                </button>
                <button onClick={() => fill('sophie@test.com','password')}
                  className="flex-1 text-xs py-1.5 px-3 rounded-lg border border-gray-300 text-gray-700 hover:border-gold hover:text-gold transition-colors">
                  Client
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Adresse email</label>
                <input type="email" required autoComplete="email"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="votre@email.com" className="input-field" />
              </div>
              <div>
                <label className="label">Mot de passe</label>
                <div className="relative">
                  <input type={showPwd ? 'text' : 'password'} required autoComplete="current-password"
                    value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    placeholder="••••••••" className="input-field pr-10" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold">
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-xs text-gray-400 hover:text-gold transition-colors">
                  Mot de passe oublié ?
                </Link>
              </div>

              <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 disabled:opacity-60">
                {loading ? 'Connexion…' : <><LogIn className="w-4 h-4" /> Se connecter</>}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Pas encore de compte ?{' '}
              <Link to="/register" className="text-gold font-medium hover:underline">S'inscrire gratuitement</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
