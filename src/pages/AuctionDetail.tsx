import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Gavel } from 'lucide-react';
import CountdownDisplay from '@/components/CountdownDisplay';
import { useAuctions } from '@/hooks/useAuctions';
import { useAuth } from '@/hooks/useAuth';
import { useCountdown } from '@/hooks/useCountdown';

export default function AuctionDetail() {
  const { id } = useParams();
  const { auctions, placeBid, endAuction } = useAuctions();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bidAmount, setBidAmount] = useState('');
  const [msg, setMsg] = useState('');

  const auction = auctions.find((a) => a.id === id);
  const cd = useCountdown(auction ? auction.endTime : Date.now());

  if (!auction) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-vccp-leather">Auction not found.</p>
        <Link to="/auctions" className="text-vccp-burgundy underline">Return to auctions</Link>
      </div>
    );
  }

  const high = auction.bids.length ? Math.max(...auction.bids.map((b) => b.amount)) : auction.startingBid;
  const reserveMet = high >= auction.reservePrice;
  const isOwner = user?.email === auction.ownerEmail;
  const isEnded = cd.expired || auction.ended;

  const submitBid = (e: any) => {
    e.preventDefault();
    setMsg('');
    if (!user) {
      navigate('/login', { state: { from: `/auctions/${auction.id}` } });
      return;
    }
    const amt = Number(bidAmount);
    if (!amt || amt <= 0) {
      setMsg('Please enter a valid bid amount.');
      return;
    }
    const res = placeBid(auction.id, user.email, amt);
    if (!res.ok) setMsg(res.error || 'Bid rejected');
    else { setMsg('Bid placed!'); setBidAmount(''); }
  };

  const sortedBids = [...auction.bids].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/auctions" className="inline-flex items-center gap-1 text-vccp-burgundy mb-4 hover:underline">
        <ArrowLeft size={16} /> Back to auctions
      </Link>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="rounded-lg overflow-hidden bg-white shadow-md">
            <img
              src={auction.imageUrl}
              alt={auction.make}
              className="w-full object-cover"
              onError={(e: any) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200'; }}
            />
          </div>
          <h1 className="text-3xl font-bold mt-4">{auction.year} {auction.make} {auction.model}</h1>
          <p className="text-vccp-ink mt-2 whitespace-pre-line">{auction.description}</p>
          <p className="mt-2 text-sm text-vccp-leather">Auctioneer: {auction.ownerEmail}</p>
        </div>

        <aside className="space-y-4">
          <div className="bg-white rounded-lg shadow-md p-5">
            <div className="text-[10px] uppercase tracking-widest text-vccp-leather">Current Highest Bid</div>
            <div className="text-4xl font-bold text-vccp-burgundy">${high.toLocaleString()}</div>
            <div className={`text-sm mt-1 ${reserveMet ? 'text-green-700' : 'text-amber-700'}`}>
              {reserveMet ? '✓ Reserve met' : 'Reserve not yet met'}
            </div>

            <div className="mt-4">
              <div className="text-[10px] uppercase tracking-widest text-vccp-leather mb-2">
                {isEnded ? 'Status' : 'Time Remaining'}
              </div>
              {isEnded ? (
                <div className="text-red-700 font-bold text-lg">Auction Ended</div>
              ) : (
                <CountdownDisplay endTime={auction.endTime} />
              )}
            </div>

            <div className="mt-4 text-sm text-vccp-leather space-y-1">
              <div><span className="font-semibold">Starting bid:</span> ${auction.startingBid.toLocaleString()}</div>
              <div><span className="font-semibold">Reserve:</span> ${auction.reservePrice.toLocaleString()}</div>
              <div><span className="font-semibold">Duration:</span> {auction.durationHours} hours</div>
              <div><span className="font-semibold">Total bids:</span> {auction.bids.length}</div>
            </div>
          </div>

          {!isEnded && !isOwner && (
            <form onSubmit={submitBid} className="bg-white rounded-lg shadow-md p-5">
              <h3 className="font-bold text-vccp-burgundy mb-3 flex items-center gap-2"><Gavel size={16} /> Place a Bid</h3>
              {!user ? (
                <p className="text-sm text-vccp-leather mb-3">
                  You must <Link to="/login" state={{ from: `/auctions/${auction.id}` }} className="text-vccp-burgundy underline">sign in</Link> to bid.
                </p>
              ) : (
                <>
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e: any) => setBidAmount(e.target.value)}
                    placeholder={`Min $${(high + 100).toLocaleString()}`}
                    className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-3 py-2 outline-none focus:border-vccp-burgundy mb-2"
                  />
                  <button type="submit" className="w-full bg-vccp-burgundy text-vccp-gold font-semibold py-2 rounded hover:bg-vccp-burgundy/90">
                    Submit Bid
                  </button>
                  {msg && <p className="text-xs mt-2 text-vccp-burgundy">{msg}</p>}
                </>
              )}
            </form>
          )}

          {isOwner && !isEnded && (
            <button
              onClick={() => { if (confirm('End auction now?')) endAuction(auction.id); }}
              className="w-full bg-red-700 text-white font-semibold py-2 rounded hover:bg-red-800"
            >
              End Auction Early
            </button>
          )}

          <div className="bg-white rounded-lg shadow-md p-5">
            <h3 className="font-bold text-vccp-burgundy mb-2">Bid History</h3>
            {sortedBids.length === 0 ? (
              <p className="text-sm text-vccp-leather">No bids yet — be the first!</p>
            ) : (
              <ul className="space-y-2 max-h-64 overflow-y-auto">
                {sortedBids.map((b) => (
                  <li key={b.id} className="flex justify-between text-sm border-b border-vccp-leather/10 pb-1">
                    <span className="text-vccp-leather truncate max-w-[140px]">{b.bidderEmail}</span>
                    <span className="font-semibold text-vccp-burgundy">${b.amount.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
