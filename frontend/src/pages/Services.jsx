import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import api from '../utils/api';

const FALLBACK = [
  { id:1, name:'Massage Relaxant',      emoji:'💆', duration:60,  price:350, description:'Un voyage sensoriel profond qui libère les tensions musculaires et apaise l\'esprit.', categoryName:'Massages'       },
  { id:2, name:'Massage Thérapeutique', emoji:'🌿', duration:90,  price:480, description:'Ciblé et précis, ce massage agit en profondeur sur les zones de tension.', categoryName:'Massages'                    },
  { id:3, name:'Massage Pierres Chaudes',emoji:'🪨',duration:90,  price:520, description:'Des pierres volcaniques chauffées glissent sur votre corps.', categoryName:'Massages'                                  },
  { id:4, name:'Hammam Royal',          emoji:'🧖', duration:75,  price:420, description:'Rituel complet : vapeur purifiante, gommage et masque à l\'argile.', categoryName:'Corps & Bien-être'                  },
  { id:5, name:'Soin Visage Signature', emoji:'💎', duration:60,  price:390, description:'Protocole sur mesure alliant nettoyage en profondeur et masques nutritifs.', categoryName:'Soins du visage'           },
  { id:6, name:'Aromathérapie',         emoji:'🕯', duration:60,  price:400, description:'L\'alliance de l\'huile essentielle et du massage crée une expérience sensorielle unique.', categoryName:'Massages'    },
  { id:7, name:'Gommage Corporel',      emoji:'🧴', duration:45,  price:280, description:'Exfoliation complète aux sucres naturels et huiles précieuses.', categoryName:'Corps & Bien-être'                     },
  { id:8, name:'Manucure Luxe',         emoji:'💅', duration:60,  price:220, description:'Soin complet des mains : bain, exfoliation, soin cuticules, massage.', categoryName:'Beauté'                          },
  { id:9, name:'Soins Capillaires',     emoji:'💇', duration:75,  price:310, description:'Diagnostic capillaire personnalisé suivi d\'un soin restructurant.', categoryName:'Beauté'                            },
  { id:10,name:'Enveloppement Algues',  emoji:'🌊', duration:60,  price:450, description:'Minéraux marins et algues purifiantes pour drainer et reminéraliser.', categoryName:'Corps & Bien-être'               },
];

export default function Services() {
  const [services,   setServices]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [active,     setActive]     = useState('Tous');
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    Promise.all([api.get('/services'), api.get('/services/categories')])
      .then(([s, c]) => {
        setServices(s.data.length ? s.data : FALLBACK);
        setCategories(c.data);
      })
      .catch(() => setServices(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  const filtered = active === 'Tous' ? services : services.filter(s => s.categoryName === active);
  const catNames = ['Tous', ...new Set(services.map(s => s.categoryName).filter(Boolean))];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-spa-black relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="absolute top-0 right-1/3 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Nos Services</motion.p>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            L'excellence du soin
          </motion.h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-5" />
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto">
            Chaque soin est une invitation au voyage. Découvrez notre collection de rituels bien-être conçus pour éveiller vos sens.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-beige border-b border-beige-dark sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {catNames.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  active === cat
                    ? 'bg-gold text-white shadow-gold'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gold hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-beige">
        <div className="max-w-7xl mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(6).fill(null).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-52 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-100 rounded" />
                    <div className="h-4 bg-gray-100 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((s, i) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity:0, y:30 }}
                  animate={{ opacity:1, y:0 }}
                  transition={{ delay: i * 0.05 }}
                  className="card-luxury group"
                >
                  {/* Gradient image area */}
                  <div className="h-52 relative flex items-center justify-center overflow-hidden"
                       style={{ background:`linear-gradient(135deg, hsl(${(i*37)%360},35%,90%), hsl(${(i*37+30)%360},30%,85%))` }}>
                    <span className="text-8xl group-hover:scale-110 transition-transform duration-500">{s.emoji}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 rounded-full px-3 py-1">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span className="text-xs font-medium text-spa-black">{s.duration} min</span>
                    </div>
                    {s.categoryName && (
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 bg-spa-black/60 backdrop-blur-sm rounded-full text-xs text-white">{s.categoryName}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-serif text-xl font-semibold text-spa-black group-hover:text-gold transition-colors leading-tight">
                        {s.name}
                      </h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">{s.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">À partir de</p>
                        <span className="font-serif text-2xl font-bold text-gold">{s.price} <span className="text-sm font-normal">MAD</span></span>
                      </div>
                      <Link
                        to={`/booking?service=${s.id}`}
                        className="btn-gold text-sm px-5 py-2.5"
                      >
                        Réserver <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Info Banner */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { emoji:'📅', title:'Réservation facile', desc:'En ligne 24h/24, 7j/7 en quelques clics' },
              { emoji:'💳', title:'Paiement sécurisé',  desc:'Carte bancaire, espèces ou virement' },
              { emoji:'✨', title:'Annulation flexible', desc:'Modification ou annulation jusqu\'à 24h avant' },
            ].map(i => (
              <div key={i.title} className="flex items-center gap-4 p-5 rounded-2xl bg-beige border border-beige-dark">
                <span className="text-3xl">{i.emoji}</span>
                <div>
                  <h4 className="font-semibold text-spa-black">{i.title}</h4>
                  <p className="text-gray-500 text-sm">{i.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
