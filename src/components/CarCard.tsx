import { Link } from 'react-router-dom';
import { MapPin, Gauge, Calendar } from 'lucide-react';
import type { CarListing } from '@/types';

export default function CarCard({ car }: { car: CarListing }) {
  return (
    <Link
      to={`/car/${car.id}`}
      className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-vccp-leather/10"
    >
      <div className="aspect-[16/10] overflow-hidden bg-vccp-leather/10">
        <img
          src={car.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800'}
          alt={`${car.year} ${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e: any) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800'; }}
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-lg text-vccp-ink leading-tight">
              {car.year} {car.make} {car.model}
            </h3>
            <p className="text-sm text-vccp-leather">{car.trim}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-vccp-burgundy">${car.price.toLocaleString()}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-vccp-ink/70">
          <span className="flex items-center gap-1"><Gauge size={12} /> {car.mileage.toLocaleString()} mi</span>
          <span className="flex items-center gap-1"><Calendar size={12} /> {car.condition}</span>
          <span className="flex items-center gap-1"><MapPin size={12} /> {car.location}</span>
        </div>
      </div>
    </Link>
  );
}
