import { Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Marketplace from '@/pages/Marketplace';
import CarDetail from '@/pages/CarDetail';
import SellCar from '@/pages/SellCar';
import Login from '@/pages/Login';
import Auctions from '@/pages/Auctions';
import AuctionDetail from '@/pages/AuctionDetail';
import NewAuction from '@/pages/NewAuction';
import { AuthProvider } from '@/hooks/useAuth';
import { ListingsProvider } from '@/hooks/useListings';
import { AuctionsProvider } from '@/hooks/useAuctions';

export default function App() {
  return (
    <AuthProvider>
      <ListingsProvider>
        <AuctionsProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Marketplace />} />
                <Route path="/car/:id" element={<CarDetail />} />
                <Route path="/sell" element={<SellCar />} />
                <Route path="/login" element={<Login />} />
                <Route path="/auctions" element={<Auctions />} />
                <Route path="/auctions/new" element={<NewAuction />} />
                <Route path="/auctions/:id" element={<AuctionDetail />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuctionsProvider>
      </ListingsProvider>
    </AuthProvider>
  );
}
