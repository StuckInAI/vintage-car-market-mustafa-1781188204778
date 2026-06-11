import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { loadJSON, saveJSON, uid } from '@/lib/storage';
import type { Auction, Bid } from '@/types';

type Ctx = {
  auctions: Auction[];
  addAuction: (data: Omit<Auction, 'id' | 'bids' | 'ended' | 'startTime' | 'endTime'>) => void;
  placeBid: (auctionId: string, bidderEmail: string, amount: number) => { ok: boolean; error?: string };
  endAuction: (id: string) => void;
};

const AuctionsContext = createContext<Ctx>({
  auctions: [],
  addAuction: () => {},
  placeBid: () => ({ ok: false }),
  endAuction: () => {},
});

const SAMPLE: Auction[] = [
  {
    id: 'auction-sample-1',
    ownerEmail: 'auctioneer@vccp.com',
    make: 'Jaguar',
    model: 'E-Type Series 1',
    year: 1965,
    description: 'Stunning E-Type roadster, matching numbers, recent service. Reserve set conservatively.',
    imageUrl: 'https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=1200',
    startingBid: 95000,
    reservePrice: 140000,
    durationHours: 24,
    startTime: Date.now() - 3600000,
    endTime: Date.now() + 22 * 3600000,
    bids: [
      { id: 'b1', bidderEmail: 'collector1@vccp.com', amount: 96000, timestamp: Date.now() - 3000000 },
      { id: 'b2', bidderEmail: 'collector2@vccp.com', amount: 102500, timestamp: Date.now() - 1800000 },
      { id: 'b3', bidderEmail: 'collector3@vccp.com', amount: 115000, timestamp: Date.now() - 600000 },
    ],
    ended: false,
  },
];

export function AuctionsProvider({ children }: { children: ReactNode }) {
  const [auctions, setAuctions] = useState<Auction[]>([]);

  useEffect(() => {
    const saved = loadJSON<Auction[] | null>('vccp_auctions', null);
    if (saved && saved.length > 0) setAuctions(saved);
    else {
      setAuctions(SAMPLE);
      saveJSON('vccp_auctions', SAMPLE);
    }
  }, []);

  const persist = (next: Auction[]) => {
    setAuctions(next);
    saveJSON('vccp_auctions', next);
  };

  const addAuction: Ctx['addAuction'] = (data) => {
    const now = Date.now();
    const a: Auction = {
      ...data,
      id: uid(),
      startTime: now,
      endTime: now + data.durationHours * 3600000,
      bids: [],
      ended: false,
    };
    persist([a, ...auctions]);
  };

  const placeBid: Ctx['placeBid'] = (auctionId, bidderEmail, amount) => {
    const a = auctions.find((x) => x.id === auctionId);
    if (!a) return { ok: false, error: 'Auction not found' };
    if (a.ended || Date.now() > a.endTime) return { ok: false, error: 'Auction has ended' };
    const highest = a.bids.length ? Math.max(...a.bids.map((b) => b.amount)) : a.startingBid;
    if (amount <= highest) return { ok: false, error: `Bid must exceed current high of $${highest.toLocaleString()}` };
    const newBid: Bid = { id: uid(), bidderEmail, amount, timestamp: Date.now() };
    const next = auctions.map((x) => (x.id === auctionId ? { ...x, bids: [...x.bids, newBid] } : x));
    persist(next);
    return { ok: true };
  };

  const endAuction = (id: string) => {
    const next = auctions.map((x) => (x.id === id ? { ...x, ended: true } : x));
    persist(next);
  };

  return (
    <AuctionsContext.Provider value={{ auctions, addAuction, placeBid, endAuction }}>
      {children}
    </AuctionsContext.Provider>
  );
}

export function useAuctions(): Ctx {
  return useContext(AuctionsContext);
}
