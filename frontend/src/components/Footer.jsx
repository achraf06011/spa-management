import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-spa-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-xl font-semibold">SPA <span className="text-gold">Luxury</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              L'art du bien-être au cœur de votre quotidien. Un refuge de sérénité où chaque soin devient une expérience inoubliable.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5">Navigation</h4>
            <ul className="space-y-2.5">
              {[['/', 'Accueil'], ['/services', 'Nos Services'], ['/booking', 'Réservation'], ['/about', 'À propos'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-gold transition-colors text-sm flex items-center gap-1.5">
                    <span className="text-gold/60">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5">Nos Soins</h4>
            <ul className="space-y-2.5">
              {['Massage Relaxant', 'Hammam Royal', 'Soins du Visage', 'Aromathérapie', 'Gommage Corporel', 'Manucure Luxe'].map(s => (
                <li key={s}>
                  <Link to="/services" className="text-gray-400 hover:text-gold transition-colors text-sm flex items-center gap-1.5">
                    <span className="text-gold/60">›</span> {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5">Informations</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                123 Avenue du Bien-être, Casablanca, Maroc
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                +212 6 00 11 22 33
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                contact@spaluxury.com
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Clock className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span>Lundi–Samedi : 9h00–20h00<br />Dimanche : 10h00–18h00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} SPA Luxury Manager. Tous droits réservés.</p>
          <p className="text-gray-600 text-xs">Fait avec <span className="text-gold">♥</span> pour votre bien-être</p>
        </div>
      </div>
    </footer>
  );
}
