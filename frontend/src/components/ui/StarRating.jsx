import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, max = 5, size = 'md', interactive = false, onChange }) {
  const sizes = { sm: 'w-3.5 h-3.5', md: 'w-5 h-5', lg: 'w-6 h-6' };
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          className={`${sizes[size]} transition-colors ${
            i < Math.round(rating) ? 'fill-gold text-gold' : 'fill-gray-200 text-gray-200'
          } ${interactive ? 'cursor-pointer hover:fill-gold hover:text-gold' : ''}`}
          onClick={() => interactive && onChange?.(i + 1)}
        />
      ))}
    </div>
  );
}
