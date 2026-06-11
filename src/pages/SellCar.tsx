import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useListings } from '@/hooks/useListings';
import {
  MAKES, BODY_STYLES, TRANSMISSIONS, DRIVETRAINS, FUEL_TYPES,
  CYLINDERS, CONDITIONS, TITLE_STATUSES, FEATURES, YEARS,
} from '@/lib/carOptions';

export default function SellCar() {
  const { user } = useAuth();
  const { addListing } = useListings();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    make: '', model: '', year: 1970, trim: '', bodyStyle: '',
    mileage: 0, price: 0, vin: '', exteriorColor: '', interiorColor: '',
    transmission: '', drivetrain: '', fuelType: 'Gasoline', engine: '',
    cylinders: '8', condition: 'Good', titleStatus: 'Clean',
    description: '', location: '', imageUrl: '',
  });
  const [features, setFeatures] = useState<string[]>([]);

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-vccp-burgundy mb-3">Login required</h1>
        <p className="text-vccp-leather mb-4">You must be signed in to list a vehicle for sale.</p>
        <button onClick={() => navigate('/login')} className="px-5 py-2 bg-vccp-burgundy text-vccp-gold rounded">Sign in</button>
      </div>
    );
  }

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const toggleFeature = (f: string) => {
    setFeatures((arr) => arr.includes(f) ? arr.filter((x) => x !== f) : [...arr, f]);
  };

  const submit = (e: any) => {
    e.preventDefault();
    if (!form.make || !form.model) {
      alert('Please fill in make and model.');
      return;
    }
    addListing({
      ...form,
      year: Number(form.year),
      mileage: Number(form.mileage),
      price: Number(form.price),
      features,
      ownerEmail: user.email,
      imageUrl: form.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200',
    });
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-vccp-burgundy mb-2">List Your Classic for Sale</h1>
      <p className="text-vccp-leather mb-6">Provide complete information so collectors know exactly what you're offering.</p>

      <form onSubmit={submit} className="space-y-6">
        <Section title="Vehicle Identity">
          <SelectField label="Make *" value={form.make} onChange={(v) => set('make', v)} options={MAKES} />
          <TextField label="Model *" value={form.model} onChange={(v) => set('model', v)} />
          <SelectField label="Year *" value={String(form.year)} onChange={(v) => set('year', Number(v))} options={YEARS.map(String)} />
          <TextField label="Trim" value={form.trim} onChange={(v) => set('trim', v)} />
          <SelectField label="Body Style" value={form.bodyStyle} onChange={(v) => set('bodyStyle', v)} options={BODY_STYLES} />
          <TextField label="VIN" value={form.vin} onChange={(v) => set('vin', v)} />
        </Section>

        <Section title="Pricing & Mileage">
          <TextField label="Asking Price (USD) *" type="number" value={String(form.price)} onChange={(v) => set('price', v)} />
          <TextField label="Mileage" type="number" value={String(form.mileage)} onChange={(v) => set('mileage', v)} />
          <TextField label="Location (City, State)" value={form.location} onChange={(v) => set('location', v)} />
        </Section>

        <Section title="Mechanicals">
          <SelectField label="Transmission" value={form.transmission} onChange={(v) => set('transmission', v)} options={TRANSMISSIONS} />
          <SelectField label="Drivetrain" value={form.drivetrain} onChange={(v) => set('drivetrain', v)} options={DRIVETRAINS} />
          <SelectField label="Fuel Type" value={form.fuelType} onChange={(v) => set('fuelType', v)} options={FUEL_TYPES} />
          <TextField label="Engine (e.g. 327 V8)" value={form.engine} onChange={(v) => set('engine', v)} />
          <SelectField label="Cylinders" value={form.cylinders} onChange={(v) => set('cylinders', v)} options={CYLINDERS} />
        </Section>

        <Section title="Appearance & Condition">
          <TextField label="Exterior Color" value={form.exteriorColor} onChange={(v) => set('exteriorColor', v)} />
          <TextField label="Interior Color" value={form.interiorColor} onChange={(v) => set('interiorColor', v)} />
          <SelectField label="Condition" value={form.condition} onChange={(v) => set('condition', v)} options={CONDITIONS} />
          <SelectField label="Title Status" value={form.titleStatus} onChange={(v) => set('titleStatus', v)} options={TITLE_STATUSES} />
        </Section>

        <Section title="Photo" cols={1}>
          <TextField label="Image URL" value={form.imageUrl} onChange={(v) => set('imageUrl', v)} />
        </Section>

        <Section title="Description" cols={1}>
          <div className="col-span-full">
            <label className="block text-xs uppercase tracking-wider text-vccp-leather mb-1">Tell the story of your car</label>
            <textarea
              value={form.description}
              onChange={(e: any) => set('description', e.target.value)}
              rows={5}
              className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-3 py-2 outline-none focus:border-vccp-burgundy"
            />
          </div>
        </Section>

        <Section title="Features & Options" cols={1}>
          <div className="col-span-full grid grid-cols-2 md:grid-cols-3 gap-2">
            {FEATURES.map((f) => (
              <label key={f} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={features.includes(f)}
                  onChange={() => toggleFeature(f)}
                  className="accent-vccp-burgundy"
                />
                {f}
              </label>
            ))}
          </div>
        </Section>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate('/')} className="px-5 py-2 border border-vccp-leather/30 rounded">Cancel</button>
          <button type="submit" className="px-6 py-2 bg-vccp-burgundy text-vccp-gold rounded font-semibold hover:bg-vccp-burgundy/90">
            Publish Listing
          </button>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children, cols = 3 }: { title: string; children: any; cols?: number }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-5">
      <h2 className="text-lg font-bold text-vccp-burgundy mb-4 border-b border-vccp-gold/40 pb-2">{title}</h2>
      <div className={`grid grid-cols-1 md:grid-cols-${cols} gap-4`}>
        {children}
      </div>
    </div>
  );
}

function TextField({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-vccp-leather mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e: any) => onChange(e.target.value)}
        className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-3 py-2 outline-none focus:border-vccp-burgundy"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-vccp-leather mb-1">{label}</label>
      <select
        value={value}
        onChange={(e: any) => onChange(e.target.value)}
        className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-3 py-2 outline-none focus:border-vccp-burgundy"
      >
        <option value="">Select...</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
