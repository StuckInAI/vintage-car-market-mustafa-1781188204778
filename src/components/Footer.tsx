import Logo from '@/components/Logo';

export default function Footer() {
  return (
    <footer className="bg-vccp-ink text-vccp-cream mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <Logo size={56} />
          <p className="mt-3 text-sm text-vccp-cream/70 leading-relaxed">
            The Vintage & Classic Car Portal — connecting passionate collectors,
            sellers and bidders since 1900s machines became dreams.
          </p>
        </div>
        <div>
          <h4 className="text-vccp-gold font-bold mb-3">Marketplace</h4>
          <ul className="text-sm space-y-1 text-vccp-cream/70">
            <li>Browse Listings</li>
            <li>Sell Your Car</li>
            <li>Search by Make</li>
            <li>Search by Year</li>
          </ul>
        </div>
        <div>
          <h4 className="text-vccp-gold font-bold mb-3">Auctions</h4>
          <ul className="text-sm space-y-1 text-vccp-cream/70">
            <li>Live Auctions</li>
            <li>Start an Auction</li>
            <li>Reserve Pricing</li>
            <li>Bidder Login</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-vccp-cream/10 py-4 text-center text-xs text-vccp-cream/50">
        © {new Date().getFullYear()} VCCP — Vintage Classic Car Portal. All rights reserved.
      </div>
    </footer>
  );
}
