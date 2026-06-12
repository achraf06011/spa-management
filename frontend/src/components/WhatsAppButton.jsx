import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phone   = '212600112233';
  const message = encodeURIComponent('Bonjour, je souhaite réserver un soin au SPA Luxury. Pouvez-vous m\'aider ?');

  return (
    <motion.a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
      style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30" />
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </motion.a>
  );
}
