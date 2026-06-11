import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Gauge, Fuel, Cog, Trash2 } from 'lucide-react';
import { useListings } from '@/hooks/useListings';
import { useAuth } from '@/hooks/useAuth';

export default function CarDetail() {
  const { id } = useParams();
  const { listings, removeListing } = useListings();
  const { user } = useAuth();
  const navigate = useNavigate();

  const car = listings.find((l) => l.id === id);

  if (!car) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-vccp-leather">Listing not found.</p>
        <Link to="/" className="text-vccp-burgundy underline">Return to marketplace</Link>
      </div>
    );
  }

  const isOwner = user && user.email === car.ownerEmail;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-1 text-vccp-burgundy mb-4 hover:underline">
        <ArrowLeft size={16} /> Back to marketplace
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-lg overflow-hidden bg-white shadow-md">
          <img
            src={car.imageUrl}
            alt={`${car.year} ${car.make}`}
            className="w-full h-full object-cover"
            onError={(e: any) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800'; }}
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-vccp-ink">
            {car.year} {car.make} {car.model}
          </h1>
          <p className="text-vccp-leather mt-1">{car.trim} • {car.bodyStyle}</p>
          <p className="text-4xl font-bold text-vccp-burgundy mt-4">${car.price.toLocaleString()}</p>

          <div className="grid grid-cols-2 gap-3 mt-6 text-sm">
            <Spec icon={<Gauge size={14} />} label="Mileage" value={`${car.mileage.toLocaleString()} mi`} />
            <Spec icon={<Calendar size={14} />} label="Condition" value={car.condition} />
            <Spec icon={<MapPin size={14} />} label="Location" value={car.location} />
            <Spec icon={<Cog size={14} />} label="Transmission" value={car.transmission} />
            <Spec icon={<Fuel size={14} />} label="Fuel" value={car.fuelType} />
            <Spec label="Engine" value={car.engine} />
            <Spec label="Cylinders" value={car.cylinders} />
            <Spec label="Drivetrain" value={car.drivetrain} />
            <Spec label="Exterior" value={car.exteriorColor} />
            <Spec label="Interior" value={car.interiorColor} />
            <Spec label="Title" value={car.titleStatus} />
            <Spec label="VIN" value={car.vin} />
          </div>

          {isOwner && (
            <button
              onClick={() => { removeListing(car.id); navigate('/'); }}
              className="mt-6 px-4 py-2 bg-red-700 text-white rounded inline-flex items-center gap-2 hover:bg-red-800"
            >
              <Trash2 size={14} /> Delete Listing
            </button>
          )}
        </div>
      </div>

      <section className="mt-10 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-vccp-burgundy mb-2">Description</h2>
        <p className="text-vccp-ink leading-relaxed whitespace-pre-line">{car.description}</p>
      </section>

      {car.features.length > 0 && (
        <section className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-vccp-burgundy mb-3">Features & Options</h2>
          <div className="flex flex-wrap gap-2">
            {car.features.map((f) => (
              <span key={f} className="px-3 py-1 bg-vccp-cream border border-vccp-leather/20 rounded-full text-sm">{f}</span>
            ))}
          </div>
        </section>
      )}

      <section className="mt-6 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-vccp-burgundy mb-2">Seller</h2>
        <p className="text-vccp-ink">{car.ownerEmail}</p>
      </section>
    </div>
  );
}

function Spec({ icon, label, value }: { icon?: any; label: string; value: string }) {
  return (
    <div className="bg-white border border-vccp-leather/10 rounded px-3 py-2">
      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-vccp-leather">
        {icon} {label}
      </div>
      <div className="font-semibold text-vccp-ink text-sm mt-0.5 break-words">{value}</div>
    </div>
  );
}
