import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Award, Leaf, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import AnimatedCounter from '../components/AnimatedCounter';
import api from '../utils/api';

const VALUES = [
  { icon: Heart,    title: 'Bienveillance',   desc: 'Chaque client est unique. Nous adaptons chaque soin avec attention et empathie.' },
  { icon: Award,    title: 'Excellence',       desc: 'Nous sélectionnons les meilleurs produits et formons continuellement nos thérapeutes.' },
  { icon: Leaf,     title: 'Naturalité',       desc: 'Des formules bio, des huiles pures, des rituels inspirés de traditions ancestrales.' },
  { icon: Sparkles, title: 'Bien-être Global', desc: 'Corps, esprit et âme — notre approche holistique transcende le simple soin.' },
];

export default function About() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    api.get('/employees').then(r => setEmployees(r.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-spa-black relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Notre Histoire</motion.p>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            L'art du bien-être<br /><span className="text-gold">depuis 2012</span>
          </motion.h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-5" />
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto">
            Fondé avec passion et dédié à votre bien-être total, SPA Luxury est devenu le référence de l'excellence en matière de soins holistiques au Maroc.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Notre Philosophie</p>
              <h2 className="section-title text-left">Un lieu de renaissance<br />et de sérénité</h2>
              <div className="w-16 h-0.5 bg-gold my-4" />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  SPA Luxury est né d'une vision simple mais profonde : créer un espace où chacun peut se reconnecter à soi-même,
                  loin de l'agitation du quotidien. Fondé en 2012 par des passionnés de bien-être, notre établissement
                  s'est imposé comme une référence dans l'art des soins holistiques.
                </p>
                <p>
                  Chaque détail de notre spa a été pensé pour éveiller vos sens : des matériaux nobles, une lumière douce,
                  des fragrances enveloppantes et une musique apaisante composent une symphonie sensorielle unique.
                </p>
                <p>
                  Nos thérapeutes, formés aux meilleures techniques internationales et aux rituels ancestraux,
                  mettent leur expertise au service de votre bien-être avec une attention et une bienveillance sans égal.
                </p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
              className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { emoji:'🌿', label:'Soins naturels',   bg:'from-green-100 to-green-200'   },
                  { emoji:'💎', label:'Luxe & Raffinement', bg:'from-blue-100 to-indigo-200'  },
                  { emoji:'🕯', label:'Ambiance Zen',     bg:'from-amber-100 to-yellow-200'  },
                  { emoji:'✨', label:'Résultats visibles', bg:'from-purple-100 to-pink-200' },
                ].map((c, i) => (
                  <motion.div key={i} whileHover={{ scale:1.03, y:-4 }}
                    className={`aspect-square rounded-2xl bg-gradient-to-br ${c.bg} flex flex-col items-center justify-center gap-3 shadow-card`}>
                    <span className="text-5xl">{c.emoji}</span>
                    <span className="font-serif font-semibold text-gray-700 text-sm text-center px-2">{c.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gold">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{ v:3500, s:'+', l:'Clients' }, { v:12, s:' ans', l:'Expérience' }, { v:5, s:'', l:'Thérapeutes' }, { v:10, s:'', l:'Soins Uniques' }].map(stat => (
              <motion.div key={stat.l} initial={{ opacity:0, scale:0.8 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }} className="text-center text-white">
                <div className="text-4xl font-serif font-bold mb-1"><AnimatedCounter target={stat.v} suffix={stat.s} /></div>
                <p className="text-white/80 text-sm">{stat.l}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Nos Valeurs</p>
            <h2 className="section-title">Ce qui nous guide chaque jour</h2>
            <div className="gold-line" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay: i*0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-card hover:shadow-luxury transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-spa-black mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {employees.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Notre Équipe</p>
              <h2 className="section-title">Des experts à votre service</h2>
              <div className="gold-line" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {employees.map((e, i) => (
                <motion.div key={e.id} initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true }} transition={{ delay: i*0.1 }}
                  className="text-center group">
                  <div className="w-24 h-24 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 border-4 border-transparent group-hover:border-gold transition-all duration-300 shadow-card">
                    <span className="text-4xl font-serif font-bold text-gold">{e.firstName[0]}</span>
                  </div>
                  <h3 className="font-serif font-semibold text-spa-black">{e.firstName} {e.lastName}</h3>
                  <p className="text-gold text-sm mt-0.5">{e.specialty}</p>
                  {e.bio && <p className="text-gray-500 text-xs mt-2 leading-relaxed line-clamp-2">{e.bio}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
