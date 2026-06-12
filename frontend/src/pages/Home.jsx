import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Award, Clock, Users, ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import AnimatedCounter from '../components/AnimatedCounter';
import StarRating from '../components/ui/StarRating';
import api from '../utils/api';

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const FEATURES = [
  { icon: Award,  title: 'Expertise Premium',   desc: 'Thérapeutes certifiés avec plus de 10 ans d\'expérience.' },
  { icon: Star,   title: 'Soins d\'Exception',  desc: 'Produits naturels et techniques ancestrales pour un résultat optimal.' },
  { icon: Clock,  title: 'Flexibilité Totale',  desc: 'Réservation en ligne 24h/24 selon vos disponibilités.' },
  { icon: Users,  title: 'Suivi Personnalisé',  desc: 'Chaque soin est adapté à vos besoins et à votre profil.' },
];

const HERO_SERVICES = [
  { emoji:'💆', label:'Massages'   },
  { emoji:'🧖', label:'Hammam'     },
  { emoji:'💎', label:'Soins Visage'},
  { emoji:'🌿', label:'Bien-être'  },
];

export default function Home() {
  const [reviews,  setReviews]  = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/reviews?published=true').then(r => setReviews(r.data.slice(0,3))).catch(() => {});
    api.get('/services').then(r => setServices(r.data.slice(0,6))).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b2e] to-[#0f172a]" />
        {/* Decorative blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-gold/5  blur-3xl animate-pulse" style={{ animationDelay:'1s' }} />
        <div className="absolute inset-0 hero-pattern opacity-40" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center pt-20">
          <motion.div
            initial="hidden" animate="visible" variants={stagger}
            className="space-y-6"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10">
              <span className="text-gold text-xs font-medium tracking-widest uppercase">Spa de Luxe 5 étoiles</span>
            </motion.div>

            {/* Title */}
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
              Offrez-vous un moment<br />
              <span className="text-transparent bg-clip-text bg-gold-gradient">de détente absolue</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={fadeUp} className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Découvrez nos soins, massages et rituels bien-être dans un environnement raffiné.
              Un havre de paix où chaque instant devient un souvenir inoubliable.
            </motion.p>

            {/* Service pills */}
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3">
              {HERO_SERVICES.map(s => (
                <span key={s.label} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm backdrop-blur-sm border border-white/20">
                  {s.emoji} {s.label}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/booking" className="btn-gold text-base px-8 py-4">
                Réserver maintenant <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/services" className="flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/30 text-white font-medium text-base hover:bg-white/10 transition-all duration-300">
                Découvrir nos soins
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-white/50" />
          </motion.div>
        </div>
      </section>

      {/* ─── STATS ─────────────────────────────────────────────── */}
      <section className="py-16 bg-gold">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value:3500, suffix:'+', label:'Clients satisfaits' },
              { value:12,   suffix:' ans', label:'D\'expérience' },
              { value:10,   suffix:'',   label:'Soins exclusifs' },
              { value:5,    suffix:' ★', label:'Note moyenne' },
            ].map(s => (
              <motion.div
                key={s.label}
                initial={{ opacity:0, scale:0.8 }}
                whileInView={{ opacity:1, scale:1 }}
                viewport={{ once:true }}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold mb-1">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <p className="text-white/80 text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES PREVIEW ──────────────────────────────────── */}
      <section className="py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once:true }}
            variants={stagger} className="text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Nos Soins</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">Une expérience hors du commun</motion.h2>
            <div className="gold-line" />
            <motion.p variants={fadeUp} className="section-subtitle mt-4">
              Chaque soin est une invitation au voyage intérieur. Nos thérapeutes vous accompagnent vers un bien-être total.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(services.length ? services : Array(6).fill(null)).map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay: i * 0.1 }}
                className="card-luxury group"
              >
                {/* Gradient header */}
                <div className="h-48 flex items-center justify-center relative overflow-hidden"
                     style={{ background:`linear-gradient(135deg, hsl(${i * 40},40%,92%), hsl(${i * 40 + 20},35%,88%))` }}>
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                    {s?.emoji || ['💆','🌿','🧖','💎','🕯','🧴'][i]}
                  </span>
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium text-spa-black">
                      {s?.duration ? `${s.duration} min` : '60 min'}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-spa-black mb-2 group-hover:text-gold transition-colors">
                    {s?.name || 'Soin Premium'}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                    {s?.description || 'Un soin d\'exception pour votre bien-être.'}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xl font-bold text-gold">
                      {s?.price ? `${s.price} MAD` : 'À partir de 250 MAD'}
                    </span>
                    <Link to={`/booking?service=${s?.id || ''}`} className="btn-gold text-xs px-4 py-2">
                      Réserver
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-outline">
              Voir tous nos soins <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY US ────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
            >
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Notre Promesse</p>
              <h2 className="section-title text-left">Pourquoi choisir<br /><span className="text-gold">SPA Luxury ?</span></h2>
              <div className="w-16 h-0.5 bg-gold my-4" />
              <p className="text-gray-500 leading-relaxed mb-8">
                Nous croyons que le bien-être est un droit fondamental. Notre équipe de thérapeutes passionnés
                vous accueille dans un espace pensé pour éveiller tous vos sens et vous offrir une parenthèse de sérénité.
              </p>
              <div className="space-y-4">
                {FEATURES.map(f => (
                  <div key={f.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                      <f.icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-spa-black mb-0.5">{f.title}</h4>
                      <p className="text-gray-500 text-sm">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { bg:'from-[#e8d5b7] to-[#c8a882]', emoji:'🌿', label:'Nature' },
                  { bg:'from-[#d4e8e5] to-[#a8c8c4]', emoji:'💎', label:'Luxe' },
                  { bg:'from-[#e8d4e8] to-[#c4a0c4]', emoji:'✨', label:'Sérénité' },
                  { bg:'from-[#d4dde8] to-[#a0b0c4]', emoji:'🕯', label:'Ambiance' },
                ].map((c, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale:1.03, y:-4 }}
                    className={`aspect-square rounded-2xl bg-gradient-to-br ${c.bg} flex flex-col items-center justify-center gap-2 cursor-default shadow-card`}
                  >
                    <span className="text-5xl">{c.emoji}</span>
                    <span className="font-serif text-white/90 font-semibold">{c.label}</span>
                  </motion.div>
                ))}
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y:[-5,5,-5] }} transition={{ duration:3, repeat:Infinity }}
                className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-luxury p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-gold fill-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Note clients</p>
                  <p className="font-bold text-spa-black">4.9 / 5 ★</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ──────────────────────────────────────── */}
      {reviews.length > 0 && (
        <section className="py-24 bg-beige">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Avis Clients</p>
              <h2 className="section-title">Ce que disent nos clients</h2>
              <div className="gold-line" />
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true }} transition={{ delay:i*0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-card hover:shadow-luxury transition-all duration-300"
                >
                  <StarRating rating={r.rating} size="sm" />
                  <p className="text-gray-600 text-sm leading-relaxed mt-3 mb-4 italic">"{r.comment}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-white text-sm font-bold">
                      {r.firstName?.[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-spa-black text-sm">{r.firstName} {r.lastName}</p>
                      <p className="text-gold text-xs">{r.serviceName}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── CTA BANNER ────────────────────────────────────────── */}
      <section className="py-20 bg-spa-black relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Votre moment de<br /><span className="text-gold">sérénité vous attend</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg">Réservez votre soin en quelques clics et laissez-vous porter par l'art du bien-être.</p>
            <Link to="/booking" className="btn-gold text-base px-10 py-4">
              Prendre rendez-vous <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
