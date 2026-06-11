import { Link } from 'react-router-dom';
import { Gavel, Plus, TrendingUp } from 'lucide-react';
import CountdownDisplay from '@/components/CountdownDisplay';
import { useAuctions } from '@/hooks/useAuctions';
import { useAuth } from '@/hooks/useAuth';

export default function Auctions() {
  const { auctions } = useAuctions();
  const { user } = useAuth();

  const live = auctions.filter((a) => !a.ended && Date.now() < a.endTime);
  const ended = auctions.filter((a) => a.ended || Date.now() >= a.endTime);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="rounded-xl bg-gradient-to-r from-vccp-ink to-vccp-burgundy p-8 mb-8 text-center text-vccp-gold">
        <Gavel size={48} className="mx-auto mb-2" />
        <h1 className="text-4xl font-bold tracking-wide">VCCP Live Auctions</h1>
        <p className="mt-2 text-vccp-cream">Bid live on the world's most coveted vintage automobiles.</p>
        <Link
          to={user ? '/auctions/new' : '/login'}
          state={{ from: '/auctions/new' }}
          className="inline-flex items-center gap-2 mt-5 bg-vccp-gold text-vccp-ink font-semibold px-5 py-2.5 rounded hover:bg-vccp-gold/90"
        >
          <Plus size={16} /> Start an Auction
        </Link>
      </div>

      <h2 className="text-2xl font-bold text-vccp-burgundy mb-4 flex items-center gap-2">
        <TrendingUp size={22} /> Live Now ({live.length})
      </h2>
      {live.length === 0 ? (
        <p className="text-vccp-leather mb-10">No live auctions at the moment. Be the first to start one!</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {live.map((a) => {
            const high = a.bids.length ? Math.max(...a.bids.map((b) => b.amount)) : a.startingBid;
            const reserveMet = high >= a.reservePrice;
            return (
              <Link
                key={a.id}
                to={`/auctions/${a.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-xl overflow-hidden border border-vccp-leather/10"
              >
                <div className="aspect-[16/10] bg-vccp-leather/10 overflow-hidden">
                  <img
                    src={a.imageUrl}
                    alt={a.make}
                    className="w-full h-full object-cover"
                    onError={(e: any) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800'; }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg">{a.year} {a.make} {a.model}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-vccp-leather">Current Bid</div>
                      <div className="text-2xl font-bold text-vccp-burgundy">${high.toLocaleString()}</div>
                      <div className={`text-xs mt-0.5 ${reserveMet ? 'text-green-700' : 'text-amber-700'}`}>
                        {reserveMet ? 'Reserve met' : 'Reserve not met'}
                      </div>
                    </div>
                    <CountdownDisplay endTime={a.endTime} compact />
                  </div>
                  <div className="mt-3 text-xs text-vccp-leather">{a.bids.length} bids</div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {ended.length > 0 && (
        <>
          <h2 className="text-2xl font-bold text-vccp-leather mb-4">Recently Ended</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ended.map((a) => {
              const high = a.bids.length ? Math.max(...a.bids.map((b) => b.amount)) : a.startingBid;
              return (
                <Link key={a.id} to={`/auctions/${a.id}`} className="bg-white/70 rounded-lg shadow overflow-hidden opacity-80">
                  <div className="aspect-[16/10] bg-vccp-leather/10">
                    <img src={a.imageUrl} alt={a.make} className="w-full h-full object-cover grayscale" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold">{a.year} {a.make} {a.model}</h3>
                    <p className="text-sm text-vccp-leather">Final: ${high.toLocaleString()}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
