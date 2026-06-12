import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Loader, Sparkles } from 'lucide-react';
import api from '../utils/api';

export default function VerifyEmail() {
  const [params]  = useSearchParams();
  const token     = params.get('token');
  const [status, setStatus] = useState('loading'); // loading | success | error | already
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) { setStatus('error'); setMessage('Lien de vérification invalide.'); return; }
    api.get(`/auth/verify-email/${token}`)
      .then(r => {
        if (r.data.alreadyVerified) { setStatus('already'); }
        else                        { setStatus('success'); }
        setMessage(r.data.message);
      })
      .catch(err => {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Lien expiré ou invalide.');
      });
  }, [token]);

  const config = {
    loading: {
      icon: <Loader className="w-12 h-12 text-gold animate-spin" />,
      bg:   'bg-gold/10',
      title:'Vérification en cours…',
      sub:  'Veuillez patienter quelques secondes.',
      cta:  null,
    },
    success: {
      icon: <CheckCircle className="w-12 h-12 text-green-500" />,
      bg:   'bg-green-50',
      title:'Email vérifié ! 🎉',
      sub:  message,
      cta:  { to:'/login', label:'Se connecter maintenant' },
    },
    already: {
      icon: <CheckCircle className="w-12 h-12 text-blue-500" />,
      bg:   'bg-blue-50',
      title:'Compte déjà actif',
      sub:  message,
      cta:  { to:'/login', label:'Se connecter' },
    },
    error: {
      icon: <XCircle className="w-12 h-12 text-red-400" />,
      bg:   'bg-red-50',
      title:'Lien invalide ou expiré',
      sub:  message,
      cta:  { to:'/register', label:'Créer un nouveau compte' },
    },
  };

  const c = config[status];

  return (
    <div className="min-h-screen bg-beige flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mb-10">
        <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shadow-gold">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="font-serif text-xl text-spa-black">SPA <span className="text-gold">Luxury</span></span>
      </Link>

      <motion.div
        initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
        className="bg-white rounded-3xl shadow-luxury p-10 max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale:0 }} animate={{ scale:1 }}
          transition={{ type:'spring', stiffness:200, damping:20, delay:0.1 }}
          className={`w-24 h-24 rounded-full ${c.bg} flex items-center justify-center mx-auto mb-6`}
        >
          {c.icon}
        </motion.div>

        <h1 className="font-serif text-2xl font-bold text-spa-black mb-3">{c.title}</h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-8">{c.sub}</p>

        {c.cta && (
          <Link to={c.cta.to} className="btn-gold w-full justify-center">
            {c.cta.label}
          </Link>
        )}

        <p className="text-xs text-gray-400 mt-5">
          <Link to="/" className="hover:text-gold transition-colors">← Retour à l'accueil</Link>
        </p>
      </motion.div>
    </div>
  );
}
