export const STATUS_LABELS = {
  pending:   'En attente',
  confirmed: 'Confirmée',
  completed: 'Terminée',
  cancelled: 'Annulée',
};

export const STATUS_CLASSES = {
  pending:   'badge-pending',
  confirmed: 'badge-confirmed',
  completed: 'badge-completed',
  cancelled: 'badge-cancelled',
};

export const DAY_NAMES = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];

export const MONTH_NAMES = ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];

export const DEMO_SERVICES = [
  { id:1,  name:'Massage Relaxant',       emoji:'💆', duration:60,  price:350, description:'Libérez les tensions musculaires' },
  { id:2,  name:'Massage Thérapeutique',  emoji:'🌿', duration:90,  price:480, description:'Soulagement des douleurs chroniques' },
  { id:3,  name:'Massage Pierres Chaudes',emoji:'🪨', duration:90,  price:520, description:'Pierres volcaniques apaisantes' },
  { id:4,  name:'Hammam Royal',           emoji:'🧖', duration:75,  price:420, description:'Rituel hammam traditionnel' },
  { id:5,  name:'Soin Visage Signature',  emoji:'💎', duration:60,  price:390, description:'Protocole sur mesure' },
  { id:6,  name:'Aromathérapie',          emoji:'🕯', duration:60,  price:400, description:'Harmonie corps & esprit' },
  { id:7,  name:'Gommage Corporel',       emoji:'🧴', duration:45,  price:280, description:'Peau veloutée et lumineuse' },
  { id:8,  name:'Manucure Luxe',          emoji:'💅', duration:60,  price:220, description:'Soins complets des mains' },
];

export const formatPrice = (price) =>
  new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(price);

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
};

export const formatDateShort = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('fr-FR', { day:'2-digit', month:'2-digit', year:'numeric' });
};

export const getImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${import.meta.env.VITE_API_URL?.replace('/api','') || ''}${path}`;
};
