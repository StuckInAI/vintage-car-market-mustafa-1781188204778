import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import Logo from '@/components/Logo';
import { useAuth } from '@/hooks/useAuth';
import type { User } from '@/types';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<User['role']>('both');

  const from = (location.state as any)?.from || '/';

  const submit = (e: any) => {
    e.preventDefault();
    if (!email || !name) {
      alert('Please enter your name and email.');
      return;
    }
    login(email, name, role);
    navigate(from);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-center mb-4">
          <Logo size={70} showText={false} />
        </div>
        <h1 className="text-2xl font-bold text-center text-vccp-burgundy mb-1">Welcome to VCCP</h1>
        <p className="text-center text-vccp-leather text-sm mb-6">Sign in to list cars, start auctions, and place bids</p>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-vccp-leather mb-1">Full Name</label>
            <input
              value={name}
              onChange={(e: any) => setName(e.target.value)}
              className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-3 py-2 outline-none focus:border-vccp-burgundy"
              placeholder="Enzo Anselmi"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-vccp-leather mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
              className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-3 py-2 outline-none focus:border-vccp-burgundy"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-vccp-leather mb-1">Role</label>
            <select
              value={role}
              onChange={(e: any) => setRole(e.target.value)}
              className="w-full bg-vccp-cream border border-vccp-leather/20 rounded px-3 py-2 outline-none focus:border-vccp-burgundy"
            >
              <option value="both">Seller & Bidder</option>
              <option value="seller">Seller / Auctioneer</option>
              <option value="bidder">Bidder</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-vccp-burgundy text-vccp-gold font-semibold py-2.5 rounded hover:bg-vccp-burgundy/90 flex items-center justify-center gap-2">
            <LogIn size={16} /> Sign In
          </button>
        </form>

        <p className="mt-4 text-xs text-center text-vccp-leather/70">
          Demo mode — credentials are stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
