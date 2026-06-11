import { useMemo, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import CarCard from '@/components/CarCard';
import { useListings } from '@/hooks/useListings';
import { MAKES, BODY_STYLES, CONDITIONS, TRANSMISSIONS } from '@/lib/carOptions';

export default function Marketplace() {
  const { listings } = useListings();
  const [search, setSearch] = useState('');
  const [make, setMake] = useState('');
  const [year, setYear] = useState('');
  const [body, setBody] = useState('');
  const [condition, setCondition] = useState('');
  const [transmission, setTransmission] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const q = search.toLowerCase();
      if (q && !`${l.make} ${l.model} ${l.trim} ${l.description}`.toLowerCase().includes(q)) return false;
      if (make && l.make !== make) return false;
      if (year && String(l.year) !== year) return false;
      if (body && l.bodyStyle !== body) return false;
      if (condition && l.condition !== condition) return false;
      if (transmission && l.transmission !== transmission) return false;
      if (minPrice && l.price < Number(minPrice)) return false;
      if (maxPrice && l.price > Number(maxPrice)) return false;
      return true;
    });
  }, [listings, search, make, year, body, condition, transmission, minPrice, maxPrice]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof filtered> = {};
    filtered.forEach((l) => {
      const key = `${l.make}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(l);
    });
    return groups;
  }, [filtered]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero */}
      <section className="relative rounded-xl overflow-hidden mb-8 bg-vccp-burgundy">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative px-8 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-vccp-gold tracking-wide">
            The Vintage Classic Car Portal
          </h1>
          <p className="mt-3 text-vccp-cream text-lg">
            Browse {listings.length} curated classics from collectors worldwide.
          </p>
        </div>
      </section>

      {/* Search bar */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex-1 flex items-center gap-2 bg-vccp-cream rounded-md px-3 py-2 border border-vccp-leather/20">
            <Search size={18} className="text-vccp-leather" />
            <input
              value={search}
              onChange={(e: any) => setSearch(e.target.value)}
              placeholder="Search make, model, trim, description..."
              className="flex-1 bg-transparent outline-none text-vccp-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          <Select label="Make" value={make} onChange={setMake} options={MAKES} />
          <Select label="Year" value={year} onChange={setYear} options={Array.from({ length: 100 }, (_, i) => String(1995 - i))} />
          <Select label="Body" value={body} onChange={setBody} options={BODY_STYLES} />
          <Select label="Condition" value={condition} onChange={setCondition} options={CONDITIONS} />
          <Select label="Trans." value={transmission} onChange={setTransmission} options={TRANSMISSIONS} />
          <NumInput label="Min $" value={minPrice} onChange={setMinPrice} />
          <NumInput label="Max $" value={maxPrice} onChange={setMaxPrice} />
        </div>
        <div className="mt-3 text-sm text-vccp-leather flex items-center gap-2">
          <Filter size={14} /> {filtered.length} of {listings.length} listings
        </div>
      </div>

      {/* Grouped grid */}
      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-16 text-vccp-leather">No listings match your filters.</div>
      ) : (
        Object.entries(grouped)
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([brand, items]) => (
            <section key={brand} className="mb-10">
              <h2 className="text-2xl font-bold text-vccp-burgundy border-b-2 border-vccp-gold pb-2 mb-4">
                {brand} <span className="text-sm font-normal text-vccp-leather">({items.length})</span>
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.sort((a, b) => b.year - a.year).map((c) => (
                  <CarCard key={c.id} car={c} />
                ))}
              </div>
            </section>
          ))
      )}
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider text-vccp-leather mb-1">{label}</label>
      <select
        value={value}
        onChange={(e: any) => onChange(e.target.value)}
        className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-2 py-1.5 text-sm outline-none focus:border-vccp-burgundy"
      >
        <option value="">Any</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function NumInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider text-vccp-leather mb-1">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e: any) => onChange(e.target.value)}
        className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-2 py-1.5 text-sm outline-none focus:border-vccp-burgundy"
      />
    </div>
  );
}
