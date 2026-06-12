import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../utils/api';

export default function ForgotPassword() {
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-beige flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
          className="bg-white rounded-3xl shadow-luxury overflow-hidden">
          <div className="bg-spa-black px-8 py-10 text-center">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-xl text-white">SPA <span className="text-gold">Luxury</span></span>
            </Link>
            <h1 className="font-serif text-3xl font-bold text-white mb-1">Mot de passe oublié</h1>
            <p className="text-gray-400 text-sm">Nous vous enverrons un lien de réinitialisation</p>
          </div>
          <div className="px-8 py-8">
            {sent ? (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-spa-black mb-2">Email envoyé !</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Si un compte existe avec <strong className="text-gold">{email}</strong>, vous recevrez un email avec les instructions.
                </p>
                <Link to="/login" className="btn-gold w-full justify-center">Retour à la connexion</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Votre adresse email</label>
                  <input type="email" required value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="votre@email.com" className="input-field" />
                </div>
                <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 disabled:opacity-60">
                  {loading ? 'Envoi…' : <><Mail className="w-4 h-4" /> Envoyer le lien</>}
                </button>
                <Link to="/login" className="flex items-center justify-center gap-1.5 text-sm text-gray-400 hover:text-gold transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Retour à la connexion
                </Link>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
