import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gavel } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useAuctions } from '@/hooks/useAuctions';
import { MAKES, YEARS } from '@/lib/carOptions';

export default function NewAuction() {
  const { user } = useAuth();
  const { addAuction } = useAuctions();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    make: '', model: '', year: 1970, description: '', imageUrl: '',
    startingBid: 10000, reservePrice: 25000, durationHours: 24,
  });

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-vccp-burgundy mb-3">Auctioneer login required</h1>
        <button onClick={() => navigate('/login', { state: { from: '/auctions/new' } })} className="px-5 py-2 bg-vccp-burgundy text-vccp-gold rounded">
          Sign in to start an auction
        </button>
      </div>
    );
  }

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: any) => {
    e.preventDefault();
    if (!form.make || !form.model) { alert('Make and model required'); return; }
    addAuction({
      ownerEmail: user.email,
      make: form.make,
      model: form.model,
      year: Number(form.year),
      description: form.description,
      imageUrl: form.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200',
      startingBid: Number(form.startingBid),
      reservePrice: Number(form.reservePrice),
      durationHours: Number(form.durationHours),
    });
    navigate('/auctions');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-vccp-burgundy flex items-center gap-2 mb-2">
        <Gavel /> Start a New Auction
      </h1>
      <p className="text-vccp-leather mb-6">Set your reserve, choose your duration, and let the bidding begin.</p>

      <form onSubmit={submit} className="bg-white rounded-lg shadow-md p-6 space-y-5">
        <div className="grid md:grid-cols-3 gap-4">
          <Field label="Make *">
            <select value={form.make} onChange={(e: any) => set('make', e.target.value)} className="input">
              <option value="">Select...</option>
              {MAKES.map((m) => <option key={m}>{m}</option>)}
            </select>
          </Field>
          <Field label="Model *">
            <input value={form.model} onChange={(e: any) => set('model', e.target.value)} className="input" />
          </Field>
          <Field label="Year">
            <select value={form.year} onChange={(e: any) => set('year', Number(e.target.value))} className="input">
              {YEARS.map((y) => <option key={y}>{y}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Image URL">
          <input value={form.imageUrl} onChange={(e: any) => set('imageUrl', e.target.value)} className="input" />
        </Field>

        <Field label="Description">
          <textarea
            value={form.description}
            onChange={(e: any) => set('description', e.target.value)}
            rows={4}
            className="input"
          />
        </Field>

        <div className="grid md:grid-cols-3 gap-4">
          <Field label="Starting Bid (USD)">
            <input type="number" value={form.startingBid} onChange={(e: any) => set('startingBid', e.target.value)} className="input" />
          </Field>
          <Field label="Reserve Price (USD)">
            <input type="number" value={form.reservePrice} onChange={(e: any) => set('reservePrice', e.target.value)} className="input" />
          </Field>
          <Field label="Duration (hours)">
            <input type="number" min={1} max={168} value={form.durationHours} onChange={(e: any) => set('durationHours', e.target.value)} className="input" />
          </Field>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate('/auctions')} className="px-5 py-2 border border-vccp-leather/30 rounded">Cancel</button>
          <button type="submit" className="px-6 py-2 bg-vccp-burgundy text-vccp-gold rounded font-semibold hover:bg-vccp-burgundy/90">
            Launch Auction
          </button>
        </div>
      </form>

      <style>{`
        .input {
          width: 100%;
          background: var(--color-vccp-cream);
          border: 1px solid rgba(92, 58, 33, 0.2);
          border-radius: 4px;
          padding: 0.5rem 0.75rem;
          outline: none;
        }
        .input:focus { border-color: var(--color-vccp-burgundy); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: any }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-vccp-leather mb-1">{label}</label>
      {children}
    </div>
  );
}
