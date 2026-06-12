import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message envoyé ! Nous vous répondrons dans les 24h.');
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name:'', email:'', phone:'', message:'' }); }, 4000);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-spa-black relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Contact</p>
          <h1 className="text-5xl font-serif font-bold text-white mb-4">Parlons de votre bien-être</h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-gray-400 text-lg">Notre équipe est là pour répondre à toutes vos questions et vous accompagner.</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-beige">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* Info */}
            <motion.div
              initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-card">
                <h3 className="font-serif text-xl font-semibold text-spa-black mb-5">Nous trouver</h3>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, label:'Adresse',  value:'123 Avenue du Bien-être\nCasablanca, Maroc' },
                    { icon: Phone,  label:'Téléphone', value:'+212 6 00 11 22 33' },
                    { icon: Mail,   label:'Email',     value:'contact@spaluxury.com' },
                    { icon: Clock,  label:'Horaires',  value:'Lun–Sam : 9h–20h\nDimanche : 10h–18h' },
                  ].map(i => (
                    <div key={i.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                        <i.icon className="w-4 h-4 text-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">{i.label}</p>
                        <p className="text-sm text-spa-black whitespace-pre-line">{i.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-white rounded-2xl shadow-card overflow-hidden h-52">
                <iframe
                  title="SPA Luxury Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.8!2d-7.58!3d33.59!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzI0LjAiTiA3wrAzNCc0OC4wIlc!5e0!3m2!1sfr!2sma!4v1"
                  width="100%" height="100%" style={{ border:0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-2xl p-8 shadow-card">
                <h3 className="font-serif text-xl font-semibold text-spa-black mb-6">Envoyez-nous un message</h3>

                {sent ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-4">
                    <CheckCircle className="w-16 h-16 text-green-500" />
                    <h4 className="font-serif text-xl font-semibold text-spa-black">Message envoyé !</h4>
                    <p className="text-gray-500 text-center">Merci pour votre message. Nous vous répondrons dans les 24 heures.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Nom complet *</label>
                        <input type="text" required value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder="Votre nom" className="input-field" />
                      </div>
                      <div>
                        <label className="label">Email *</label>
                        <input type="email" required value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          placeholder="votre@email.com" className="input-field" />
                      </div>
                    </div>
                    <div>
                      <label className="label">Téléphone</label>
                      <input type="tel" value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        placeholder="+212 6 00 00 00 00" className="input-field" />
                    </div>
                    <div>
                      <label className="label">Message *</label>
                      <textarea required rows={5} value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="Comment pouvons-nous vous aider ?" className="input-field resize-none" />
                    </div>
                    <button type="submit" className="btn-gold w-full">
                      Envoyer le message <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
