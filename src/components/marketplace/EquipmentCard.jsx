import { Link } from 'react-router-dom';
import { MapPin, Building2, Clock, Package, Truck } from 'lucide-react';
import { CATEGORIES, formatCurrency, getStatusColor } from '../../lib/constants';

export default function EquipmentCard({ item }) {
  const cat = CATEGORIES.find((c) => c.id === item.category);

  return (
    <Link
      to={`/marketplace/${item.id}`}
      className="card overflow-hidden flex flex-col group hover:border-electric-400 transition-all"
    >
      <div className="relative h-48 bg-navy-100 overflow-hidden">
        <img
          src={item.image_url || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600'}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className={`${getStatusColor(item.status)} capitalize backdrop-blur-sm bg-white/90`}>
            {item.status}
          </span>
          {item.pan_india_delivery && (
            <span className="badge bg-cyan-500/90 text-white backdrop-blur-sm flex items-center gap-1">
              <Truck className="w-3 h-3" /> Pan-India
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <span className="badge bg-navy-900/80 text-white backdrop-blur-sm">
            {item.condition}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="text-xs font-semibold text-electric-600 mb-1">
          {cat?.name || item.category}
        </div>
        <h3 className="font-bold text-navy-900 text-lg leading-snug mb-2 group-hover:text-electric-600 transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-sm text-navy-600 line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>

        <div className="space-y-1.5 text-xs text-navy-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-navy-400" />
            <span className="truncate">{item.owner_name} • {item.institution}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-navy-400" />
            <span className="truncate">{item.pickup_location}</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="flex items-center gap-1">
              <Package className="w-3.5 h-3.5 text-navy-400" />
              {item.available_quantity}/{item.quantity} avail
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-navy-400" />
              {item.borrowing_duration}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-navy-100 flex items-center justify-between">
          <div>
            <span className="text-lg font-extrabold text-navy-900">
              {formatCurrency(item.rental_amount)}
            </span>
            {item.rental_amount > 0 && (
              <span className="text-xs text-navy-500"> / period</span>
            )}
          </div>
          <span className="text-xs font-semibold text-electric-600 group-hover:translate-x-0.5 transition-transform">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
