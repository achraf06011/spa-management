import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, User, LogOut, LayoutDashboard, Calendar, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/',          label: 'Accueil' },
  { to: '/services',  label: 'Services' },
  { to: '/about',     label: 'À propos' },
  { to: '/contact',   label: 'Contact' },
];

export default function Navbar() {
  const [open,      setOpen]      = useState(false);
  const [scrolled,  setScrolled]  = useState(false);
  const [userMenu,  setUserMenu]  = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); setUserMenu(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled;

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        transparent
          ? 'bg-transparent'
          : 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className={`font-serif text-lg font-semibold tracking-wide transition-colors ${transparent ? 'text-white' : 'text-spa-black'}`}>
                SPA<span className="text-gold"> Luxury</span>
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  location.pathname === l.to
                    ? 'text-gold bg-gold/10'
                    : transparent
                    ? 'text-white/90 hover:text-white hover:bg-white/10'
                    : 'text-gray-600 hover:text-gold hover:bg-gold/5'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenu(!userMenu)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200 ${
                    transparent
                      ? 'border-white/30 text-white hover:bg-white/10'
                      : 'border-gray-200 text-gray-700 hover:border-gold hover:text-gold'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center text-white text-xs font-bold">
                    {user.firstName?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-sm font-medium">{user.firstName}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <AnimatePresence>
                  {userMenu && (
                    <motion.div
                      initial={{ opacity:0, y:-10, scale:0.95 }}
                      animate={{ opacity:1, y:0,   scale:1    }}
                      exit={  { opacity:0, y:-10, scale:0.95 }}
                      className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-luxury border border-gray-100 py-2 z-50"
                    >
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs text-gray-400">Connecté en tant que</p>
                        <p className="text-sm font-medium text-spa-black">{user.firstName} {user.lastName}</p>
                      </div>
                      {isAdmin ? (
                        <Link to="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:text-gold hover:bg-gold/5 transition-colors">
                          <LayoutDashboard className="w-4 h-4" /> Tableau de bord
                        </Link>
                      ) : (
                        <>
                          <Link to="/client" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:text-gold hover:bg-gold/5 transition-colors">
                            <User className="w-4 h-4" /> Mon espace
                          </Link>
                          <Link to="/client/bookings" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:text-gold hover:bg-gold/5 transition-colors">
                            <Calendar className="w-4 h-4" /> Mes réservations
                          </Link>
                        </>
                      )}
                      <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors mt-1 border-t border-gray-100">
                        <LogOut className="w-4 h-4" /> Se déconnecter
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link to="/login"    className={`text-sm font-medium px-4 py-2 rounded-full transition-colors ${transparent ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:text-gold'}`}>
                  Connexion
                </Link>
                <Link to="/booking" className="btn-gold text-sm px-5 py-2.5">
                  Réserver
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden p-2 rounded-full transition-colors ${transparent ? 'text-white' : 'text-spa-black'}`}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0, height:0 }}
            animate={{ opacity:1, height:'auto' }}
            exit={  { opacity:0, height:0 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(l => (
                <Link key={l.to} to={l.to}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    location.pathname === l.to ? 'text-gold bg-gold/10' : 'text-gray-700 hover:text-gold hover:bg-gold/5'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-gray-100 space-y-2">
                {user ? (
                  <>
                    <Link to={isAdmin ? '/admin' : '/client'} className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:text-gold hover:bg-gold/5">
                      {isAdmin ? 'Tableau de bord' : 'Mon espace'}
                    </Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50">
                      Se déconnecter
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login"   className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:text-gold">Connexion</Link>
                    <Link to="/booking" className="block btn-gold text-center">Réserver maintenant</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
